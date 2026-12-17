import { ActivityArt } from './ActivityArt';
import { DentalIcon, dentalTone } from '../components/DentalIcon';
import { ArrowRight, Heart, Shield, Gamepad2 } from 'lucide-react';
import { Link } from 'react-router';
import { materials } from '../data/validatedMaterials';

const tools = [
  {
    to: '/tools/timer',
    icon: 'timer',
    title: 'Timer Sikat Gigi',
    desc: '2 menit interaktif dengan panduan area per area. Jadikan sikat gigi lebih menyenangkan!',
  },
  {
    to: '/games/ortu',
    icon: 'parents',
    title: 'Orang Tua Cerdas',
    desc: '8 skenario nyata tentang keputusan kesehatan gigi anak. Uji dan tingkatkan pengetahuan Anda!',
  },
  {
    to: '/games/tts',
    icon: 'crossword',
    title: 'TTS Gigi Sehat',
    desc: 'Teka-teki silang istilah kesehatan gigi yang edukatif. Belajar sambil bermain!',
  },
  {
    to: '/games/ular-tangga',
    icon: 'ladder',
    title: 'Ular Tangga',
    desc: 'Permainan papan 2 pemain dengan fakta kesehatan gigi. Main bersama anak!',
  },
];

const parentArticles = materials.filter(({ id }) =>
  ['tumbuh-gigi-anak', 'teknik-sikat-gigi', 'nutrisi-gigi', 'periksa-dokter-gigi'].includes(id),
);

export function ParentHub() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-orange-50/60 to-amber-50/40">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <Heart size={14} />
            Khusus untuk Orang Tua
          </div>
          <h2 className="text-gray-900 mb-4" style={{ fontSize: '2.25rem', fontWeight: 700 }}>
            Pusat Panduan <span className="text-orange-600">Orang Tua</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Semua yang Anda butuhkan untuk menjaga senyum sehat Si Kecil — dari bayi hingga remaja.
            Berbasis jurnal ilmiah, WHO, Kemenkes RI, dan AAPD.
          </p>
        </div>

        {/* Parent Articles */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-gray-800" style={{ fontWeight: 700, fontSize: '1.25rem' }}>
              📚 Materi untuk Orang Tua
              <span className="ml-2 text-sm text-gray-400 font-normal">Berdasarkan jurnal WHO, AAPD & Kemenkes RI</span>
            </h3>
            <Link to="/materi" className="text-teal-600 text-sm hover:text-teal-700 flex items-center gap-1">
              Lihat Semua <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {parentArticles.map(article => (
              <Link
                key={article.id}
                to={`/materi/${article.id}`}
                data-tone={dentalTone(article.id)} className="dental-card overflow-hidden group"
              >
                <div className="h-36 overflow-hidden relative">
                  <img
                    src={article.image}
                    alt=""
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute bottom-2 left-3">
                    <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">{article.category}</span>
                  </div>
                </div>
                <div className="topic-row px-3">
                  <DentalIcon topic={article.id} />
                  <h4 className="text-gray-800 text-sm leading-snug group-hover:text-teal-700 transition-colors" style={{ fontWeight: 600 }}>
                    {article.title}
                  </h4>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Interactive Tools */}
        <div>
          <h3 className="text-gray-800 mb-6" style={{ fontWeight: 700, fontSize: '1.25rem' }}>
            <Gamepad2 className="inline-block mr-1 text-teal-700" /> Tools & Games Interaktif
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {tools.map(tool => (
              <Link
                key={tool.to}
                to={tool.to}
                className="activity-card activity-tool"
                data-activity={tool.icon}
              >
                <ActivityArt icon={tool.icon} />
                <div className="flex flex-col flex-1 p-5">
                  <h4 className="text-gray-900 font-bold text-base mb-2">{tool.title}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">{tool.desc}</p>
                  <div className="activity-start">Mulai <ArrowRight size={14} /></div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* WHO/Kemenkes stamp */}
        <div className="mt-10 flex items-center gap-4 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex-wrap">
          <Shield size={32} className="text-teal-600 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-gray-800 font-semibold text-sm">Konten Berbasis Bukti Ilmiah</p>
            <p className="text-gray-500 text-xs leading-relaxed">
              Semua artikel di bagian Orang Tua dilengkapi referensi dari: WHO, Kementerian Kesehatan RI (Kemenkes), American Academy of Pediatric Dentistry (AAPD), Ikatan Dokter Gigi Anak Indonesia (IDGAI), dan jurnal kedokteran gigi terindeks internasional.
            </p>
          </div>
          <div className="flex gap-2 flex-wrap">
            {['WHO', 'Kemenkes RI', 'AAPD', 'IDGAI'].map(org => (
              <span key={org} className="bg-teal-50 text-teal-700 text-xs px-2.5 py-1 rounded-full font-medium border border-teal-200">{org}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
