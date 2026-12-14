import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { BookOpen, CheckCircle2, Lock } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { MissionTest } from '../components/MissionTest';
import { getCategory } from '../data/evaluasiQuestions';
import { materials } from '../data/validatedMaterials';
import { useAuth } from '../lib/auth';
import { supabase } from '../lib/supabaseClient';

// Halaman Evaluasi = Posttest (soal sama dengan pretest).
// Syarat: pretest selesai (dijaga RootLayout) dan seluruh materi sudah ditandai dibaca; diisi satu kali per akun.
export default function Evaluasi() {
  const { user, results, isAdmin } = useAuth();
  const uid = user?.id;
  const bypass = isAdmin || uid === 'preview-tamu'; // admin dan tamu pratinjau tidak punya catatan bacaan
  const total = materials.length;
  const [previous] = useState(() => results.find((r) => r.type === 'posttest') ?? null);
  const [read, setRead] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    if (!uid || bypass || previous) return;
    let active = true;
    void (async () => {
      const { data, error } = await supabase.from('material_reads').select('material_id').eq('user_id', uid);
      if (!active) return;
      if (error) { setFailed(true); return; }
      const n = new Set((data ?? []).map((r) => r.material_id)).size;
      setRead(n);
      if (n >= total) setUnlocked(true);
    })();
    return () => { active = false; };
  }, [uid, bypass, previous, total]);

  let body;
  if (previous) {
    const cat = getCategory(previous.score);
    body = (
      <Notice icon={<CheckCircle2 size={30} />} tone="teal" title="Posttest sudah Anda kerjakan">
        <p className="mb-1">Nilai Anda: <strong className="text-teal-700 text-xl">{previous.score}/{previous.total}</strong> · Kategori <strong>{cat.label}</strong></p>
        <p className="text-sm text-gray-500 mb-5">Posttest hanya dapat diisi satu kali per akun agar hasil penelitian tetap sahih. Terima kasih atas partisipasi Anda.</p>
        <Link to="/" className="inline-block px-7 py-3 rounded-full bg-teal-600 hover:bg-teal-700 text-white font-semibold">Ke Beranda</Link>
      </Notice>
    );
  } else if (bypass || unlocked) {
    body = <MissionTest mode="posttest" />;
  } else if (failed) {
    body = (
      <Notice icon={<Lock size={30} />} tone="amber" title="Syarat Posttest belum dapat diperiksa">
        <p className="text-sm text-gray-600 mb-5">Status bacaan materi tidak dapat dimuat. Periksa koneksi internet, lalu muat ulang halaman ini.</p>
        <button onClick={() => window.location.reload()} className="px-7 py-3 rounded-full bg-teal-600 hover:bg-teal-700 text-white font-semibold">Muat Ulang</button>
      </Notice>
    );
  } else if (read === null) {
    body = <div className="min-h-[60vh] flex items-center justify-center"><div className="w-10 h-10 rounded-full border-4 border-teal-200 border-t-teal-600 animate-spin" /></div>;
  } else {
    body = (
      <Notice icon={<Lock size={30} />} tone="amber" title="Posttest belum dapat dibuka">
        <p className="text-gray-700 mb-3">Pelajari seluruh materi terlebih dahulu, lalu tekan <strong>Tandai sudah dibaca</strong> pada tiap materi.</p>
        <div className="max-w-xs mx-auto mb-5">
          <div className="flex justify-between text-sm text-gray-600 mb-1.5"><span>Materi dibaca</span><span className="font-semibold">{read}/{total}</span></div>
          <div className="h-2.5 rounded-full bg-amber-100 overflow-hidden"><div className="h-full rounded-full bg-teal-500 transition-all" style={{ width: `${(read / total) * 100}%` }} /></div>
        </div>
        <Link to="/materi" className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-teal-600 hover:bg-teal-700 text-white font-semibold"><BookOpen size={16} /> Buka Materi</Link>
      </Notice>
    );
  }

  return (
    <div>
      <Header />
      <div className="pt-16">{body}</div>
      <Footer />
    </div>
  );
}

function Notice({ icon, tone, title, children }: { icon: React.ReactNode; tone: 'teal' | 'amber'; title: string; children: React.ReactNode }) {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-5 py-12 bg-gradient-to-b from-[#e8f7f3] to-[#fff8ec]">
      <div className="max-w-md w-full text-center bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
        <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4 ${tone === 'teal' ? 'bg-teal-100 text-teal-700' : 'bg-amber-100 text-amber-700'}`}>{icon}</div>
        <h1 className="font-display text-2xl text-teal-950 mb-3">{title}</h1>
        {children}
      </div>
    </div>
  );
}
