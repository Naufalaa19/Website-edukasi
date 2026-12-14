import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useAuth } from '../lib/auth';

// Persetujuan responden (informed consent) sebelum mengikuti pretest
export default function Consent() {
  const { user, giveConsent, logout } = useAuth();
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!agree) return;
    setBusy(true);
    setErr('');
    try { await giveConsent(); }
    catch (x) { setErr(x instanceof Error ? x.message : 'Persetujuan belum dapat disimpan. Coba lagi.'); }
    finally { setBusy(false); }
  }

  return (
    <div className="font-friendly min-h-screen bg-[#f3fbf9] flex items-center justify-center px-5 py-10">
      <form onSubmit={submit} className="w-full max-w-xl bg-white rounded-3xl shadow-xl border border-teal-100 p-7 sm:p-9">
        <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center mb-4"><ShieldCheck size={24} /></div>
        <h1 className="font-display text-2xl text-teal-950 mb-1">Persetujuan Responden</h1>
        <p className="text-sm text-gray-500 mb-5">Halo, {user?.name}. Mohon baca informasi berikut sebelum melanjutkan.</p>

        <div className="text-sm text-gray-700 leading-relaxed space-y-3 mb-5">
          <p>Situs ini merupakan bagian dari penelitian tentang pengaruh media website interaktif terhadap pengetahuan kesehatan gigi dan mulut orang tua.</p>
          <p><strong>Data yang dicatat:</strong> nama, email, riwayat masuk (login), materi yang Anda tandai sudah dibaca, serta jawaban dan nilai Pretest/Posttest. Data hanya dilihat oleh peneliti yang berwenang dan dipakai untuk keperluan penelitian.</p>
          <p><strong>Sifat partisipasi:</strong> sukarela. Pretest dan Posttest masing-masing diisi satu kali per akun, tanpa batas waktu dan tanpa penilaian benar-salah terhadap diri Anda. Anda dapat berhenti kapan saja dengan keluar dari situs.</p>
        </div>

        <label className="flex items-start gap-3 rounded-2xl bg-teal-50 border border-teal-100 p-4 cursor-pointer mb-4">
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 h-5 w-5 accent-teal-600" />
          <span className="text-sm text-teal-900">Saya telah membaca dan memahami informasi di atas, serta bersedia menjadi responden penelitian ini.</span>
        </label>

        {err && <p role="alert" className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-2.5 mb-3">{err}</p>}

        <button type="submit" disabled={!agree || busy} className="w-full py-3.5 rounded-2xl bg-teal-600 hover:bg-teal-700 disabled:bg-teal-300 text-white font-bold transition">
          {busy ? 'Menyimpan…' : 'Setuju dan Lanjutkan'}
        </button>
        <button type="button" onClick={logout} className="w-full mt-3 text-sm text-gray-500 hover:text-teal-700">Saya tidak setuju, keluar</button>
      </form>
    </div>
  );
}
