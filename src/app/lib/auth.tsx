import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase, isConfigured } from './supabaseClient';
import { rememberGoogleReturnPath } from './loginReturn';

export interface AuthUser { consentAt?: string; pretestDone?: boolean; id: string; name: string; email: string; institution?: string; city?: string }
export interface ResultRow { type: 'pretest' | 'posttest'; score: number; total: number; at: string }

interface Ctx {
  user: AuthUser | null;
  isAdmin: boolean;
  results: ResultRow[];
  ready: boolean;
  hasPretest: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (f: { name: string; email: string; password: string; institution?: string; city?: string; consent?: boolean }) => Promise<{ needsConfirm: boolean }>;
  loginGoogle: () => Promise<void>;
  canPreview: boolean;
  giveConsent: () => Promise<void>;
  loginPreview: () => void;
  logout: () => Promise<void>;
  saveResult: (type: 'pretest' | 'posttest', score: number, answers: unknown) => Promise<{ synced: boolean }>;
}

const AuthContext = createContext<Ctx | null>(null);

const toUser = (s: Session | null): AuthUser | null => {
  const u = s?.user;
  if (!u) return null;
  const m: any = u.user_metadata || {};
  return {
    id: u.id,
    email: u.email || '',
    name: m.name || m.full_name || (u.email || '').split('@')[0],
    institution: m.institution,
    city: m.city,
    pretestDone: m.pretest_done === true,
    consentAt: typeof m.consent_at === 'string' ? m.consent_at : undefined,
  };
};

const friendly = (msg: string) => {
  if (/Invalid login credentials/i.test(msg)) return 'Email atau kata sandi salah.';
  if (/already registered|already been registered/i.test(msg)) return 'Email sudah terdaftar. Silakan masuk.';
  if (/Email not confirmed/i.test(msg)) return 'Email belum dikonfirmasi. Cek kotak masuk email Anda.';
  if (/provider is not enabled|Unsupported provider/i.test(msg)) return 'Login Google belum diaktifkan di Supabase (Authentication > Providers > Google).';
  if (/rate limit|too many/i.test(msg)) return 'Terlalu banyak percobaan. Tunggu beberapa menit lalu coba lagi.';
  if (/Password should be|at least 6/i.test(msg)) return 'Kata sandi minimal 6 karakter.';
  if (/valid email|invalid.*email/i.test(msg)) return 'Format email tidak valid.';
  if (/signups? (not allowed|are disabled)/i.test(msg)) return 'Pendaftaran email dinonaktifkan di Supabase (Authentication > Providers > Email).';
  if (/Failed to fetch|NetworkError/i.test(msg)) return 'Tidak dapat terhubung ke Supabase. Periksa koneksi dan kunci proyek.';
  return msg;
};

const PREVIEW_KEY = 'kge_preview_user';
const PREVIEW_ID = 'preview-tamu';
const inFrame = () => { try { return window.top !== window; } catch { return true; } };
const previewUser = (): AuthUser => ({ id: PREVIEW_ID, name: 'Tamu Pratinjau', email: 'pratinjau@lokal', consentAt: 'pratinjau' });
const isPreviewActive = () => inFrame() && sessionStorage.getItem(PREVIEW_KEY) === '1';

const PENDING_KEY = 'kge_pending_results';
const readPending = (): any[] => { try { return JSON.parse(localStorage.getItem(PENDING_KEY) || '[]'); } catch { return []; } };
const writePending = (x: any[]) => localStorage.setItem(PENDING_KEY, JSON.stringify(x));

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [adminId, setAdminId] = useState<string | null>(null);
  const [results, setResults] = useState<ResultRow[]>([]);
  const [ready, setReady] = useState(false);
  const logged = useRef<string | null>(null);

  const loadResults = useCallback(async (uid: string) => {
    const { data } = await supabase.from('results').select('type,score,total,at').eq('user_id', uid).order('at', { ascending: true });
    setResults((data as ResultRow[]) || []);
  }, []);

  const recordLogin = useCallback(async (u: AuthUser, provider: string, isRegister: boolean, signInAt?: string) => {
    if (!signInAt) return;
    const key = `kge_logged_${u.id}`;
    const eventKey = `${u.id}:${signInAt}`;
    if (logged.current === eventKey || sessionStorage.getItem(key) === signInAt) return;
    logged.current = eventKey;
    sessionStorage.setItem(key, signInAt);
    const { error } = await supabase.from('login_events').insert({ user_id: u.id, name: u.name, email: u.email, provider, is_register: isRegister, at: signInAt });
    if (error) {
      if (logged.current === eventKey) logged.current = null;
      if (sessionStorage.getItem(key) === signInAt) sessionStorage.removeItem(key);
    }
  }, []);

  // Kirim ulang nilai yang sempat gagal tersimpan (mis. koneksi putus / tabel belum siap)
  const flushPending = useCallback(async (uid: string) => {
    const all = readPending();
    const mine = all.filter((r) => r.user_id === uid);
    if (!mine.length) return;
    const rest = all.filter((r) => r.user_id !== uid);
    const failed: any[] = [];
    for (const r of mine) {
      const { error } = await supabase.from('results').insert(r);
      if (error && error.code !== '23505') failed.push(r); // 23505 = sudah tercatat (satu kali per akun)
    }
    writePending([...rest, ...failed]);
    if (failed.length < mine.length) await loadResults(uid);
  }, [loadResults]);

  useEffect(() => {
    if (!user || user.id === PREVIEW_ID) return;
    flushPending(user.id);
    const t = setInterval(() => flushPending(user.id), 20000);
    return () => clearInterval(t);
  }, [user, flushPending]);

  useEffect(() => {
    if (isPreviewActive()) { setUser(previewUser()); setReady(true); }
    if (!isConfigured) { setReady(true); return; }
    let alive = true;
    let revision = 0;
    const apply = async (s: Session | null, event?: string) => {
      const u = toUser(s);
      if (!alive || (!u && isPreviewActive())) return;
      const current = ++revision;
      try {
        if (u && s) {
          const provider = s.user.app_metadata.provider || 'email';
          const fresh = !!s.user.last_sign_in_at && Math.abs(Date.parse(s.user.last_sign_in_at) - Date.parse(s.user.created_at)) < 60_000;
          if (event === 'SIGNED_IN' || event === 'INITIAL_SESSION') void recordLogin(u, provider, fresh, s.user.last_sign_in_at).catch(() => {});
          const [{ data: admin }] = await Promise.all([supabase.rpc('is_site_admin'), loadResults(u.id)]);
          if (alive && current === revision) setAdminId(admin === true ? u.id : null);
        } else {
          setAdminId(null);
          setResults([]);
        }
      } finally {
        if (alive && current === revision) {
          setUser(u);
          setReady(true);
        }
      }
    };
    const { data: sub } = supabase.auth.onAuthStateChange((event, s) => {
      // jangan await supabase di dalam callback langsung (hindari deadlock)
      setTimeout(() => { void apply(s, event).catch(() => {}); }, 0);
    });
    return () => { alive = false; sub.subscription.unsubscribe(); };
  }, [loadResults, recordLogin]);

  const guard = () => {
    if (!isConfigured) throw new Error('Kunci Supabase belum diisi di src/app/lib/supabaseClient.ts.');
  };

  const value: Ctx = {
    user, results, ready, isAdmin: !!user && adminId === user.id,
    hasPretest: results.some((r) => r.type === 'pretest') || !!user?.pretestDone || (!!user && localStorage.getItem(`kge_pre_${user.id}`) === '1'),
    login: async (email, password) => {
      guard();
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim().toLowerCase(), password });
      if (error) throw new Error(friendly(error.message));
    },
    register: async (f) => {
      guard();
      const { data, error } = await supabase.auth.signUp({
        email: f.email.trim().toLowerCase(),
        password: f.password,
        options: {
          emailRedirectTo: window.location.origin + '/login',
          data: { name: f.name.trim(), institution: f.institution || '', city: f.city || '', ...(f.consent ? { consent_at: new Date().toISOString() } : {}) },
        },
      });
      if (error) throw new Error(friendly(error.message));
      // email sudah terdaftar (Supabase mengembalikan user tanpa identities)
      if (data.user && data.user.identities && data.user.identities.length === 0) throw new Error('Email sudah terdaftar. Silakan masuk.');
      return { needsConfirm: !data.session };
    },
    canPreview: inFrame(),
    loginPreview: () => {
      if (!inFrame()) return;
      sessionStorage.setItem(PREVIEW_KEY, '1');
      setResults([]);
      setUser(previewUser());
      setReady(true);
    },
    giveConsent: async () => {
      guard();
      const consent_at = new Date().toISOString();
      const { error } = await supabase.auth.updateUser({ data: { consent_at } });
      if (error) throw new Error(friendly(error.message));
      setUser((u) => (u ? { ...u, consentAt: consent_at } : u));
    },
    loginGoogle: async () => {
      guard();
      if (window.top !== window) throw new Error('Buka situs hosting langsung di browser untuk melanjutkan dengan Google.');
      // Redirect di tab yang sama; setelah Google, Supabase kembali ke domain tempat situs dibuka.
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: window.location.origin + '/login', queryParams: { prompt: 'select_account' } },
      });
      if (error) throw new Error(friendly(error.message));
    },
    logout: async () => {
      sessionStorage.removeItem(PREVIEW_KEY);
      await supabase.auth.signOut();
      rememberGoogleReturnPath(null);
      logged.current = null;
      setUser(null);
      setResults([]);
    },
    saveResult: async (type, score, answers) => {
      if (!user) throw new Error('Silakan masuk terlebih dahulu.');
      const row = { user_id: user.id, name: user.name, email: user.email, type, score, total: 40, answers, at: new Date().toISOString() };
      let synced = true;
      if (user.id === PREVIEW_ID) {
        localStorage.setItem(`kge_pre_${user.id}`, '1');
        setResults((p) => [...p, { type, score, total: 40, at: row.at }]);
        return { synced: false };
      }
      try {
        if (!isConfigured) throw new Error('not configured');
        const { error } = await supabase.from('results').insert(row);
        if (error && error.code !== '23505') throw error;
      } catch (e) {
        // jangan hilangkan data responden: simpan di perangkat lalu kirim otomatis nanti
        synced = false;
        writePending([...readPending(), row]);
        console.warn('Nilai disimpan sementara di perangkat:', e);
      }
      if (type === 'pretest') {
        localStorage.setItem(`kge_pre_${user.id}`, '1');
        // tandai di akun agar tidak diminta lagi saat login ulang / di perangkat lain
        void supabase.auth.updateUser({ data: { pretest_done: true } }).then(() => setUser((u) => (u ? { ...u, pretestDone: true } : u)));
      }
      setResults((p) => [...p, { type, score, total: 40, at: row.at }]);
      return { synced };
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const c = useContext(AuthContext);
  if (!c) throw new Error('useAuth must be used inside AuthProvider');
  return c;
}
