import { DentalIcon, dentalTone } from '../components/DentalIcon';

const features = [
  {
    icon: 'proteksi',
    title: 'Pencegahan Karies Gigi',
    desc: 'Karies gigi dapat dicegah dengan menyikat gigi 2x sehari menggunakan pasta berfluoride, membatasi gula, dan melakukan pemeriksaan rutin.',
  },
  {
    icon: 'radang',
    title: 'Penyakit Gusi',
    desc: 'Gingivitis dan periodontitis disebabkan oleh plak yang menumpuk di garis gusi. Gusi merah, bengkak, dan berdarah adalah tanda peringatan awal.',
  },
  {
    icon: 'medis',
    title: 'Perawatan Medis Gigi',
    desc: 'Scaling, tambal gigi, perawatan saluran akar, dan prosedur lainnya membantu mengatasi masalah gigi sebelum berkembang lebih serius.',
  },
  {
    icon: 'bersih',
    title: 'Kebersihan Mulut Optimal',
    desc: 'Kombinasi sikat gigi, benang gigi, sikat lidah, dan obat kumur antiseptik menciptakan kebersihan mulut yang menyeluruh.',
  },
  {
    icon: 'air',
    title: 'Fluoride & Air Putih',
    desc: 'Air putih membantu membersihkan sisa makanan dan bakteri. Fluoride memperkuat email gigi dan mencegah demineralisasi.',
  },
  {
    icon: 'sayur',
    title: 'Nutrisi untuk Gigi Sehat',
    desc: 'Kalsium, fosfor, dan vitamin D memperkuat gigi. Sayur dan buah segar merangsang produksi air liur yang melindungi gigi.',
  },
  {
    icon: 'jantung',
    title: 'Gigi & Kesehatan Tubuh',
    desc: 'Kesehatan mulut yang buruk berhubungan dengan penyakit jantung, diabetes, dan komplikasi kehamilan. Jaga gigi = jaga tubuh.',
  },
  {
    icon: 'deteksi',
    title: 'Deteksi Dini Masalah Gigi',
    desc: 'Pemeriksaan rutin setiap 6 bulan membantu mendeteksi karies, keretakan, perubahan jaringan lunak, bahkan kanker mulut sejak dini.',
  },
];

export function Features() {
  return (
    <section id="fitur" className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            Informasi Penting
          </div>
          <h2 className="text-gray-900 mb-4" style={{ fontSize: '2.25rem', fontWeight: 700 }}>
            Kenali Kesehatan Gigi & Mulut
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Pahami berbagai aspek penting kesehatan gigi dan mulut — dari pencegahan, perawatan,
            hingga hubungannya dengan kesehatan tubuh secara keseluruhan
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, i) => (
            <div
              key={i}
              data-tone={dentalTone(feat.icon)}
              className="dental-card feature-frame p-6"
            >
              <DentalIcon topic={feat.icon} />
              <h3 className="text-gray-900 mb-2" style={{ fontSize: '1.08rem', fontWeight: 700 }}>
                {feat.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}