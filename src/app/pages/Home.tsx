import { Link } from 'react-router';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Features } from '../components/Features';
import { Tips } from '../components/Tips';
import { Gallery } from '../components/Gallery';
import { FAQ } from '../components/FAQ';
import { Footer } from '../components/Footer';
import { WHOStandards } from '../components/WHOStandards';
import { ParentHub } from '../components/ParentHub';
import { MaterialCatalog } from './MaterialLibrary';
import { GAME_COUNT } from './Games';
import { ActivityArt } from '../components/ActivityArt';
import { ChevronRight } from 'lucide-react';

const interactiveFeatures = [
  {
    to: '/games',
    icon: 'games',
    title: 'Games Edukatif',
    desc: `${GAME_COUNT} game dan alat interaktif: Sikat Semua Gigi, Baik atau Buruk, Cocokkan Masalah Gigi, TTS, Ular Tangga, Orang Tua Cerdas, dan Timer Sikat Gigi. Belajar sambil bermain!`,
    badge: `${GAME_COUNT} Game`,
  },
  {
    to: '/quiz',
    icon: 'quiz',
    title: 'Quiz Pengetahuan',
    desc: '15 soal pilihan ganda komprehensif tentang kesehatan gigi & mulut. Ukur seberapa jauh pemahaman Anda!',
    badge: '15 Soal',
  },
  {
    to: '/evaluasi',
    icon: 'posttest',
    title: 'Posttest Orang Tua',
    desc: 'Misi akhir 40 pernyataan Benar/Salah (sama dengan pretest) untuk melihat kemajuan pengetahuan Anda.',
    badge: '40 Soal',
  },
  {
    to: '/komentar',
    icon: 'comments',
    title: 'Papan Komentar',
    desc: 'Papan diskusi interaktif ala Padlet. Bagikan pengalaman, tips, atau tanyakan sesuatu kepada komunitas!',
    badge: 'Komunitas',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <About />

      {/* Interactive Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              Fitur Interaktif
            </div>
            <h2 className="text-gray-900 mb-4" style={{ fontSize: '2.25rem', fontWeight: 700 }}>
              Belajar dengan Cara yang Menyenangkan
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Lebih dari sekadar membaca — uji pengetahuan, mainkan game, dan berdiskusi bersama komunitas!
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {interactiveFeatures.map((feat) => (
              <Link key={feat.to} to={feat.to} className="activity-card" data-activity={feat.icon}>
                <ActivityArt icon={feat.icon} badge={feat.badge} />
                <div className="flex flex-col flex-1 p-6">
                  <h3 className="text-gray-900 mb-2" style={{ fontWeight: 700, fontSize: '1.1rem' }}>
                    {feat.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-5">{feat.desc}</p>
                  <div className="activity-start">
                    Mulai <ChevronRight size={14} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <MaterialCatalog preview />

      <Features />
      <WHOStandards />
      <ParentHub />
      <Tips />
      <Gallery />

      {/* CTA Banner */}
      <section className="py-20 px-4 bg-gradient-to-br from-teal-600 via-teal-700 to-cyan-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white px-4 py-1.5 rounded-full text-sm mb-6">
            <span className="w-2 h-2 bg-teal-300 rounded-full animate-pulse"></span>
            Mulai Perjalanan Sehat Anda
          </div>
          <h2 className="text-white mb-4" style={{ fontSize: '2.5rem', fontWeight: 700, lineHeight: 1.3 }}>
            Jadikan Kesehatan Gigi<br />Prioritas Anda Sekarang
          </h2>
          <p className="text-teal-100 text-lg mb-8 max-w-2xl mx-auto">
            Bergabunglah dengan ribuan masyarakat Indonesia yang telah sadar akan pentingnya
            kesehatan gigi. Mulai dengan langkah kecil, hasilkan perubahan besar.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/quiz" className="bg-white text-teal-700 px-8 py-3.5 rounded-full hover:bg-teal-50 transition-all font-medium text-base shadow-lg">
              Ikuti Quiz Sekarang
            </Link>
            <Link to="/games" className="border-2 border-white/50 text-white px-8 py-3.5 rounded-full hover:bg-white/10 transition-all text-base">
              Main Game Edukatif
            </Link>
          </div>
        </div>
      </section>

      <FAQ />
      <Footer />
    </div>
  );
}
