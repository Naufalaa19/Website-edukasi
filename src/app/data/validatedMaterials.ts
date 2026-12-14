import { materialMedia } from './materialMedia';

// Transkripsi bagian materi dan daftar pustaka dari dokumen Uji Kelayakan Materi.
export type MaterialBlock =
  | { type: 'paragraph' | 'heading'; text: string }
  | { type: 'list' | 'steps'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] };

interface Material {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  content: MaterialBlock[];
}

export const materialGroups: { title: string; materials: Material[] }[] = [
  { title: "Penyakit Gigi dan Mulut", materials: [
    {
      id: "karies-gigi",
      title: "Karies gigi (gigi berlubang)",
      image: "/img/materi-karies.svg",
      imageAlt: "Ilustrasi lubang pada gigi akibat karies",
      content: [
        {"type": "paragraph", "text": "Karies gigi adalah kerusakan struktur gigi akibat aktivitas bakteri dalam mulut dan merupakan penyakit gigi paling umum di dunia (Fejerskov dkk., 2015). Karies terjadi karena interaksi empat faktor, yaitu bakteri (terutama Streptococcus mutans), substrat berupa makanan manis, gigi yang rentan, dan waktu paparan yang lama (Selwitz dkk., 2007). Karies berkembang bertahap mulai dari bercak putih (demineralisasi awal pada email), karies email biasanya mulai timbul kecoklatan dan sering menyangkut makanan, karies dentin yang mulai terasa ngilu, karies pulpa yang terasa sangat sakit."},
      ],
    },
    {
      id: "gingivitis",
      title: "Gingivitis (radang gusi)",
      image: "/img/materi-gingivitis.svg",
      imageAlt: "Ilustrasi gusi yang merah dan bengkak",
      content: [
        {"type": "paragraph", "text": "Gingivitis adalah peradangan pada gusi yang merupakan bentuk paling ringan dari penyakit periodontal, ditandai gusi merah, bengkak, dan mudah berdarah saat menyikat gigi (Murakami dkk., 2018). Penyebab utamanya adalah penumpukan plak pada garis gusi, dengan faktor risiko berupa merokok, perubahan hormonal, diabetes, dan kekurangan vitamin C (Löe dkk., 1965). Gingivitis dapat sembuh total bila ditangani tepat waktu dengan cara menghilangkan plak melalui penyikatan gigi yang benar, pembersihan sela gigi dengan benang gigi setiap hari, dan pembersihan karang gigi atau scaling oleh tenaga kesehatan  (Newman dkk., 2019)."},
      ],
    },
    {
      id: "periodontitis",
      title: "Periodontitis",
      image: "/img/materi-periodontitis.svg",
      imageAlt: "Ilustrasi peradangan dan kerusakan jaringan penyangga gigi",
      content: [
        {"type": "paragraph", "text": "Periodontitis adalah penyakit peradangan pada jaringan penyangga gigi yang dapat merusak gusi, ligamen periodontal, dan tulang alveolar. Penyakit ini dapat berkembang dari peradangan gusi yang tidak terkendali, terutama ketika plak dan karang gigi dibiarkan menumpuk. Tidak semua gingivitis berkembang menjadi periodontitis, tetapi peradangan yang menetap perlu diperiksa dan ditangani (NIDCR, 2025)."},
        {"type": "paragraph", "text": "Tanda yang dapat ditemukan meliputi gusi berdarah atau menyusut, bau mulut menetap, terbentuknya celah/kantong gusi yang lebih dalam, gigi terasa berubah posisi atau goyang, serta rasa tidak nyaman saat mengunyah. Pada anak, keluhan atau tanda tersebut perlu dinilai dokter gigi karena kegoyangan gigi juga dapat berkaitan dengan pergantian gigi susu secara normal."},
        {"type": "paragraph", "text": "Perawatan bergantung pada tingkat keparahan. Dokter gigi dapat melakukan pembersihan profesional, scaling dan root planing (pembersihan permukaan akar gigi), memberikan instruksi kebersihan mulut, dan pada kondisi tertentu merujuk pasien untuk perawatan periodontal lanjutan. Perawatan di rumah tetap diperlukan untuk mengendalikan plak, tetapi tidak menggantikan perawatan profesional pada periodontitis (NIDCR, 2025)."},
      ],
    },
    {
      id: "sariawan",
      title: "Sariawan (stomatitis aftosa rekuren)",
      image: "/img/materi-sariawan.svg",
      imageAlt: "Ilustrasi luka sariawan pada jaringan mulut",
      content: [
        {"type": "paragraph", "text": "Sariawan atau Recurrent Aphthous Stomatitis (RAS) adalah luka terbuka yang nyeri pada mukosa mulut dan merupakan lesi mukosa mulut yang paling umum dijumpai (Scully & Porter, 2008). Sariawan tidak menular dan bukan disebabkan oleh virus herpes, melainkan kondisi multifaktorial yang dipicu antara lain oleh kekurangan zat besi, vitamin B12, folat, dan zinc, stres, trauma lokal, serta bahan pembusa sodium lauryl sulfate (SLS) pada pasta gigi (Porter dkk., 2000; Herlofson & Barkvoll, 1994). Berdasarkan ukurannya, sariawan dibagi menjadi RAS minor, mayor, dan herpetiform. Sariawan yang tidak sembuh lebih dari 3 minggu perlu diperiksakan ke dokter atau dokter gigi."},
      ],
    },
    {
      id: "bau-mulut",
      title: "Halitosis (bau mulut)",
      image: "/img/materi-halitosis.svg",
      imageAlt: "Ilustrasi napas tidak sedap",
      content: [
        {"type": "paragraph", "text": "Halitosis adalah kondisi napas tidak sedap yang bersumber dari rongga mulut, saluran napas, atau sistem pencernaan, dan memengaruhi sekitar 25–30% populasi dunia (Scully & Greenman, 2008). Bau mulut terutama disebabkan oleh lapisan lidah yang kotor, penyakit gusi, plak yang menumpuk, lubang gigi dan karang gigi. Pembersihan lidah secara rutin terbukti mengurangi senyawa penyebab bau hingga 75% (Quirynen dkk., 2004)."},
        {"type": "paragraph", "text": "Kebiasaan atau kondisi yang dapat memicu bau mulut dan dapat diperbaiki antara lain: tidak menyikat gigi secara teratur, tidak membersihkan sela gigi, tidak membersihkan permukaan lidah, sering mengonsumsi makanan/minuman beraroma tajam, merokok atau terpapar asap rokok, kurang minum hingga mulut terasa kering, serta membiarkan gigi berlubang atau gusi meradang. Pada anak, orang tua perlu membantu membentuk rutinitas menyikat gigi pagi dan malam, membersihkan lidah dengan lembut, memastikan anak cukup minum air putih, dan membatasi camilan/minuman manis (NHS, 2024)"},
      ],
    },
    {
      id: "gigi-sensitif",
      title: "Gigi sensitif",
      image: "/img/sensitif.png",
      imageAlt: "Gambar pendukung materi tentang gigi sensitif",
      content: [
        {"type": "paragraph", "text": "Gigi sensitif (dentin hypersensitivity) adalah kondisi gigi terasa ngilu saat terkena rangsangan panas, dingin, manis, atau asam, dan dialami oleh sekitar 1 dari 8 orang dewasa (West dkk., 2015). Kondisi ini terjadi ketika lapisan dentin terbuka sehingga rangsangan dari luar mencapai saraf gigi (Canadian Advisory Board on Dentin Hypersensitivity, 2003). Penyebab umumnya adalah erosi email, menyikat gigi terlalu keras, gusi yang menyusut, gigi retak, dan fraktur/karies. Penanganannya, jika disebabkan oleh erosi atau dentin terbuka, dokter gigi dapat menganjurkan pasta gigi khusus gigi sensitif, penggunaan sikat berbulu lembut, teknik menyikat tanpa tekanan berlebihan, dan pengurangan paparan makanan/minuman asam. Jika ngilu disebabkan oleh karies, jaringan karies perlu dirawat dan gigi dapat ditambal sesuai indikasi. Jika disebabkan oleh retak atau patah, dokter gigi perlu menilai kedalaman dan luas kerusakan untuk menentukan perawatan, misalnya restorasi atau perawatan lain. Karena itu, jangan hanya mengandalkan pasta gigi sensitif apabila nyeri menetap, terasa spontan, atau muncul saat menggigit(Rasni & Khoman, 2021)"},
      ],
    },
  ] },
  { title: "Pencegahan Kesehatan Gigi dan Mulut", materials: [
    {
      id: "teknik-sikat-gigi",
      title: "Teknik menyikat gigi",
      image: "/img/technique-fones.svg",
      imageAlt: "Gerakan melingkar pada permukaan luar gigi dengan teknik Fones",
      content: [
        {"type": "paragraph", "text": "Menyikat gigi adalah tindakan kebersihan mulut yang paling mendasar, dan teknik yang tepat sama pentingnya dengan frekuensi menyikat (Kemenkes RI, 2012). Teknik yang salah dapat menyebabkan resesi gusi dan abrasi email, terutama bila menyikat dengan tekanan berlebih (Sangnes & Gjermo, 1976). Teknik fones adalah salah satu teknik menyikat gigi yang umum digunakan yaitu dengan cara:"},
        {"type": "steps", "items": ["Gunakan pasta gigi berfluorida secukupnya: sebesar olesan tipis seperti butir beras untuk anak di bawah 3 tahun dan sebesar biji kacang polong untuk anak usia 3 tahun ke atas. Orang tua perlu mengawasi anak agar pasta gigi tidak ditelan (Kementerian Kesehatan RI, 2012).", "Mulai dari permukaan luar gigi. Rapatkan gigi atas dan bawah secara perlahan. Tempatkan bulu sikat tegak lurus pada permukaan luar gigi (bagian yang menghadap bibir dan pipi), lalu gerakkan sikat membentuk lingkaran-lingkaran besar secara lembut. Gerakan melingkar dilakukan berulang dan berurutan dari satu sisi ke sisi lainnya sehingga gigi atas, gigi bawah, dan tepi gusi ikut tersikat. Jangan menekan sikat terlalu kuat (Sari et al., 2023)", "Untuk permukaan dalam gigi yang menghadap lidah dan langit-langit, buka mulut. Bagian ini lebih sulit dijangkau dengan gerakan melingkar Fones; arahkan kepala sikat ke permukaan dalam dan lakukan gerakan pendek, lembut, serta terkontrol. Pada bagian dalam gigi depan, pegang sikat lebih tegak agar ujung bulu sikat dapat menjangkau permukaannya. Pastikan sisi dalam gigi atas dan bawah dibersihkan ( Kementerian Kesehatan RI, 2012).", "Bersihkan permukaan kunyah gigi geraham dengan gerakan pendek maju-mundur secara perlahan. Gerakan ini merupakan gerakan tambahan karena gerakan melingkar Fones terutama digunakan pada permukaan luar gigi. Bersihkan seluruh permukaan kunyah geraham kanan dan kiri, atas dan bawah (Kementerian Kesehatan RI, 2012).", "Lakukan penyikatan secara sistematis pada semua bagian mulut: permukaan luar, permukaan dalam, dan permukaan kunyah gigi. Sikat gigi selama sekitar 2 menit, dua kali sehari, yaitu pagi setelah sarapan dan malam sebelum tidur. Anak perlu didampingi agar tidak ada bagian gigi yang terlewat (Kementerian Kesehatan RI, 2012)", "Setelah selesai, ludahkan sisa pasta gigi dan hindari berkumur dengan air terlalu banyak agar fluorida yang tersisa tetap bekerja. Bersihkan sikat gigi di bawah air mengalir, tiriskan, dan simpan dalam posisi tegak agar cepat kering (Kementerian Kesehatan RI, 2012)."]},
        {"type": "paragraph", "text": "Menyikat gigi dilakukan 2 kali sehari selama minimal 2 menit menggunakan sikat berbulu lembut dan pasta gigi berfluoride yang memiliki kadar 1000ppm, serta sikat gigi diganti setiap 3 bulan (van der Weijden & Slot, 2011). Selain itu, sela gigi perlu dibersihkan sekali sehari menggunakan benang gigi (dental floss) atau alat pembersih interdental yang sesuai dengan ukuran ruang antargigi. Untuk anak, orang tua dapat membantu penggunaan benang gigi secara perlahan agar gusi tidak terluka dan permukaan lidah juga dapat menjadi tempat tertahannya sisa makanan dan lapisan bakteri yang berkontribusi terhadap bau mulut. Bersihkan lidah satu kali sehari menggunakan pembersih lidah (tongue scraper) atau bagian pembersih lidah pada sikat gigi. Julurkan lidah, letakkan alat di bagian belakang lidah sejauh yang masih nyaman, lalu tarik perlahan ke arah ujung lidah. Ulangi beberapa kali dengan tekanan ringan dan bilas alat setelah digunakan. Jangan menggosok terlalu kuat atau memaksakan alat hingga menimbulkan rasa sakit atau refleks muntah  (Labaron et al., 2022)."},
      ],
    },
    {
      id: "nutrisi-gigi",
      title: "Mengatur konsumsi makanan",
      image: "/img/nutrisi.png",
      imageAlt: "Pilihan makanan dalam materi pengaturan konsumsi makanan",
      content: [
        {"type": "paragraph", "text": "Frekuensi konsumsi gula perlu dibatasi karena bakteri plak mengubah gula menjadi asam yang dapat melarutkan mineral gigi. WHO menganjurkan asupan gula bebas kurang dari 10% total energi harian dan, bila memungkinkan, kurang dari 5% untuk memperoleh manfaat kesehatan tambahan. Untuk praktik sehari-hari, orang tua dapat membatasi permen, biskuit manis, kue, minuman kemasan berpemanis, teh manis, dan minuman bersoda; hindari kebiasaan menyeruput minuman manis sedikit demi sedikit sepanjang hari (WHO, 2025)."},
        {"type": "list", "items": ["Utamakan air putih sebagai minuman sehari-hari.", "Sediakan makanan beragam dan bergizi, seperti sayur, buah utuh, sumber protein, dan makanan pokok sesuai kebutuhan anak.", "Batasi frekuensi camilan manis dan lengket; bila diberikan, sajikan pada waktu makan, bukan berulang kali di antara waktu makan.", "Hindari memberikan minuman manis sebelum tidur atau membiarkan anak tidur dengan botol berisi minuman manis.", "Setelah mengonsumsi makanan/minuman manis atau asam, berkumur dengan air putih dapat membantu membersihkan sisa makanan; tetap lakukan penyikatan gigi sesuai jadwal."]},
      ],
    },
    {
      id: "fluorida-topikal",
      title: "Penggunaan Fluoride/Topikal Aplikasi Fluor",
      image: "/img/materi-fluorida.svg",
      imageAlt: "Skema pengolesan fluorida pada permukaan email dengan kuas",
      content: [
        {"type": "paragraph", "text": "Fluoride membantu memperkuat email dan mendukung proses remineralisasi, yaitu pengembalian mineral pada permukaan gigi yang mulai kehilangan mineral akibat paparan asam. Fluorida juga membantu menurunkan risiko terjadinya karies."},
        {"type": "paragraph", "text": "Topikal aplikasi fluoride adalah perawatan gigi berupa pemberian atau pengolesan zat fluoride secara langsung ke permukaan luar gigi (email), tujuannya untuk memperkuat dan melindungi gigi dari kerusakan gigi atau lubang gigi. Pengaplikasian topikal aplikasi fluoride dilakukan oleh dokter gigi atau perawat gigi."},
      ],
    },
    {
      id: "fissure-sealant",
      title: "Fissure Sealant",
      image: "/img/materi-sealant.svg",
      imageAlt: "Skema alur geraham sebelum dan setelah ditutup sealant",
      content: [
        {"type": "paragraph", "text": "Pit dan fissure sealant adalah suatu tindakan pencegahan karies pada gigi yang mempunyai garis atau cekungan pada permukaan kunyah gigi yang dalam sehingga lebih mudah terserang karies atau lubang gigi. Fissure sealant ini dapat dilakukan oleh tenaga ahli atau klinik gigi."},
      ],
    },
    {
      id: "periksa-dokter-gigi",
      title: "Periksa ke Dokter Gigi",
      image: "/img/materi-pemeriksaan.svg",
      imageAlt: "Skema pemeriksaan permukaan gigi dengan cermin mulut",
      content: [
        {"type": "paragraph", "text": "Pemeriksaan gigi secara berkala membantu menemukan karies, peradangan gusi, dan masalah lain sebelum keluhan menjadi berat. Jadwal kunjungan ditentukan berdasarkan kondisi dan risiko anak; karena itu, orang tua sebaiknya mengikuti interval yang disarankan dokter gigi, bukan menunggu sampai anak mengeluh sakit. Segera periksakan anak bila terdapat sakit gigi, lubang, gusi bengkak/berdarah, bau mulut menetap, gigi retak, atau pembengkakan pada wajah. (Kementerian Kesehatan RI, 2012)"},
      ],
    },
  ] },
  { title: "Perawatan ketika Penyakit atau Keluhan Sudah Terjadi", materials: [
    {
      id: "perawatan-karies",
      title: "Perawatan karies gigi",
      image: "/img/materi-tambalan.svg",
      imageAlt: "Skema lubang karies sebelum dan setelah penambalan",
      content: [
        {"type": "paragraph", "text": "Pada lesi awal yang belum membentuk lubang, dokter gigi dapat menganjurkan pengendalian faktor risiko, penggunaan fluorida, dan pemantauan. Jika lubang telah terbentuk, perawatan dapat berupa pembuangan jaringan karies dan penambalan. Bila kerusakan telah mencapai pulpa, dokter gigi menilai apakah diperlukan perawatan pulpa atau tindakan lain. Pembengkakan, demam, nyeri berat, atau anak sulit makan perlu segera diperiksakan (NIDCR, 2025)."},
      ],
    },
    {
      id: "perawatan-gusi",
      title: "Perawatan gingivitis dan periodontitis",
      image: "/img/materi-scaling.svg",
      imageAlt: "Ilustrasi penggunaan alat scaling untuk membersihkan karang gigi",
      content: [
        {"type": "paragraph", "text": "Pada gingivitis, perawatan berfokus pada penghilangan plak melalui perbaikan cara menyikat gigi, pembersihan sela gigi, dan pembersihan karang gigi secara profesional bila terdapat kalkulus. Pada periodontitis, dokter gigi perlu menilai jaringan penyangga gigi dan dapat melakukan scaling serta root planing atau merujuk pasien untuk perawatan lanjutan. Kontrol berkala dan kebersihan mulut harian diperlukan untuk mempertahankan hasil perawatan ( NIDCR, 2026)."},
      ],
    },
    {
      id: "perawatan-sariawan",
      title: "Perawatan sariawan",
      image: "/img/materi-sariawan.svg",
      imageAlt: "Ilustrasi sariawan pada mukosa mulut",
      content: [
        {"type": "paragraph", "text": "Sariawan ringan umumnya membaik sendiri. Perawatan suportif meliputi menjaga kebersihan mulut dengan lembut, memilih makanan lunak, menghindari makanan yang memicu nyeri, dan memastikan anak cukup minum. Obat pereda nyeri atau obat oles hanya digunakan sesuai anjuran tenaga kesehatan, terutama pada anak. Sariawan yang berat, sering kambuh, atau mengganggu makan dan minum perlu diperiksa ( NIDCR, 2026)."},
      ],
    },
    {
      id: "perawatan-halitosis",
      title: "Perawatan halitosis",
      image: "/img/materi-bersih-lidah.svg",
      imageAlt: "Skema membersihkan lidah dari belakang ke arah ujung",
      content: [
        {"type": "paragraph", "text": "Perawatan bau mulut disesuaikan dengan sumbernya. Jika berkaitan dengan plak atau lapisan lidah, perbaiki penyikatan gigi, pembersihan sela gigi, dan pembersihan lidah. Jika terdapat karies, gingivitis, atau periodontitis, masalah tersebut harus ditangani oleh dokter gigi. Bau mulut yang menetap meskipun kebersihan mulut sudah baik memerlukan evaluasi lebih lanjut untuk mencari kemungkinan penyebab di luar rongga mulut (Madden dkk, 2026)."},
      ],
    },
    {
      id: "perawatan-gigi-sensitif",
      title: "Perawatan gigi sensitif",
      image: "/img/sensitif.png",
      imageAlt: "Gambar pendukung materi perawatan gigi sensitif",
      content: [
        {"type": "paragraph", "text": "Dokter gigi perlu menentukan apakah ngilu benar-benar disebabkan oleh dentin terbuka atau merupakan gejala karies, retak, tambalan rusak, atau penyakit gusi. Penanganan dapat berupa pasta gigi desensitisasi dan pengurangan faktor pemicu bila sesuai. Karies perlu ditambal atau dirawat sesuai kedalamannya, sedangkan gigi retak memerlukan evaluasi dan restorasi yang sesuai. Nyeri spontan, nyeri saat menggigit, atau nyeri yang menetap bukan kondisi yang sebaiknya ditangani sendiri dengan pasta gigi sensitif (Utami & Komara, 2015; Tarigan, 2013)."},
      ],
    },
  ] },
  { title: "Jenis dan Pertumbuhan Gigi", materials: [
    {
      id: "tumbuh-gigi-anak",
      title: "Jenis dan Pertumbuhan Gigi",
      image: "/img/materi-jenis-gigi.svg",
      imageAlt: "Perbandingan bentuk gigi seri, taring, geraham kecil, dan geraham besar",
      content: [
        {"type": "paragraph", "text": "Menurut Djamil dan Sadono (2011) Jenis, Pertumbuhan serta pergantian gigi antara lain :"},
        {"type": "heading", "text": "Jenis dan Susunan Gigi"},
        {"type": "paragraph", "text": "Secara fungsi dan bentuk, gigi dibagi menjadi empat kelompok utama:"},
        {"type": "list", "items": ["Gigi seri (insisivus): Berada di bagian depan dengan tepi tajam untuk memotong dan menggigit makanan.", "Gigi taring (kaninus): Terletak di sudut lengkung gigi dengan ujung runcing untuk merobek dan mengoyak makanan.", "Gigi geraham kecil (premolar): Hanya ada pada gigi tetap, berfungsi menghancurkan dan menggiling makanan.", "Gigi geraham besar (molar): Berukuran paling lebar dengan permukaan kunyah luas untuk melumatkan makanan."]},
        {"type": "table", "headers": ["Jenis Gigi", "Jumlah Gigi Susu", "Jumlah Gigi Tetap", "Fungsi Utama"], "rows": [["Gigi Seri (Insisivus)", "8 (4 atas, 4 bawah)", "8 (4 atas, 4 bawah)", "Memotong makanan"], ["Gigi Taring (Kaninus)", "4 (2 atas, 2 bawah)", "4 (2 atas, 2 bawah)", "Merobek makanan"], ["Geraham Kecil (Premolar)", "Tidak ada (0)", "8 (4 atas, 4 bawah)", "Menghancurkan makanan"], ["Geraham Besar (Molar)", "8 (4 atas, 4 bawah)", "12 (6 atas, 6 bawah — termasuk 4 gigi bungsu)", "Menggiling & melumatkan makanan"], ["Total", "20 buah", "32 buah", ""]]},
        {"type": "heading", "text": "2. Jadwal Tumbuh (Erupsi) & Tanggal Gigi"},
        {"type": "paragraph", "text": "Menurut Ikatan Dokter Anak Indonesia (IDAI) dan literatur kedokteran gigi (Poltekkes Kemenkes, MSD Manual), pertumbuhan gigi melewati tiga fase: fase gigi susu (6 bulan–6 tahun), fase gigi bercampur (6–12 tahun), dan fase gigi tetap (mulai 12 tahun ke atas)."},
        {"type": "heading", "text": "A. Jadwal Gigi Susu (Tumbuh & Tanggal)"},
        {"type": "paragraph", "text": "Gigi susu mulai tumbuh pada usia 6–8 bulan dan lengkap 20 buah di usia 2,5–3 tahun. Gigi susu berperan penting menjaga ruang agar gigi tetap tumbuh di posisi yang tepat."},
        {"type": "table", "headers": ["Jenis Gigi Susu", "Usia Tumbuh (Erupsi)", "Usia Tanggal"], "rows": [["Gigi seri tengah (insisivus sentral)", "6–10 bulan (bawah lebih dulu)", "6–7 tahun"], ["Gigi seri samping (insisivus lateral)", "8–16 bulan", "7–8 tahun"], ["Gigi geraham pertama (molar 1)", "12–19 bulan", "9–11 tahun"], ["Gigi taring (kaninus)", "16–23 bulan", "9–12 tahun"], ["Gigi geraham kedua (molar 2)", "20–33 bulan", "10–12 tahun"]]},
        {"type": "heading", "text": "B. Jadwal Tumbuh Gigi Tetap (Permanen)"},
        {"type": "paragraph", "text": "Gigi tetap mulai muncul pada usia 6 tahun. Gigi geraham pertama (molar 1) tumbuh langsung di belakang deretan gigi susu tanpa menggantikan gigi susu mana pun, sehingga sering dikira gigi susu padahal sudah permanen."},
        {"type": "table", "headers": ["Jenis Gigi Tetap", "Rahang Bawah", "Rahang Atas", "Keterangan"], "rows": [["Geraham pertama (Molar 1)", "6–7 tahun", "6–7 tahun", "Tumbuh tanpa mengganti gigi susu"], ["Gigi seri tengah (Insisivus 1)", "6–7 tahun", "7–8 tahun", "Menggantikan seri tengah susu"], ["Gigi seri samping (Insisivus 2)", "7–8 tahun", "8–9 tahun", "Menggantikan seri samping susu"], ["Gigi taring (Kaninus)", "9–10 tahun", "11–12 tahun", "Menggantikan taring susu"], ["Geraham kecil 1 (Premolar 1)", "10–12 tahun", "10–11 tahun", "Menggantikan geraham 1 susu"], ["Geraham kecil 2 (Premolar 2)", "11–12 tahun", "10–12 tahun", "Menggantikan geraham 2 susu"], ["Geraham kedua (Molar 2)", "11–13 tahun", "12–13 tahun", "Tumbuh di belakang Molar 1"], ["Geraham ketiga / bungsu (Molar 3)", "17–21 tahun", "17–21 tahun", "Tumbuh paling akhir (sering impaksi)"]]},
      ],
    },
  ] },
];

// Gambar awal tiap materi memakai foto klinis asli (lihat materialMedia.ts).
export const materials = materialGroups.flatMap(({ title, materials }) =>
  materials.map((material) => {
    const hero = materialMedia[material.id]?.hero;
    return { ...material, category: title, image: hero?.src ?? material.image, imageAlt: hero?.alt ?? material.imageAlt };
  }),
);

export const materialReferences = [
  "Bass, C. C. (1954). An effective method of personal oral hygiene. Journal of the Louisiana State Medical Society, 106(2), 57–73.",
  "Beauchamp, J., et al. (2008). Evidence-based clinical recommendations for pit-and-fissure sealants. Journal of the American Dental Association, 139(3), 257–268.",
  "Canadian Advisory Board on Dentin Hypersensitivity. (2003). Consensus-based recommendations for diagnosis and management. Journal of the Canadian Dental Association, 69(4), 221–226.",
  "Djamil, M. S. (2011). A-Z kesehatan gigi: Panduan lengkap kesehatan gigi keluarga. Solo: Metagraf.",
  "Fejerskov, O., Nyvad, B., & Kidd, E. (2015). Dental Caries: The Disease and its Clinical Management (3rd ed.). Wiley Blackwell.",
  "Fones, A. C. (1934). Mouth Hygiene (4th ed.). Philadelphia: Lea & Febiger.",
  "Herlofson, B. B., & Barkvoll, P. (1994). Sodium lauryl sulfate and recurrent aphthous ulcers: A preliminary study. Acta Odontologica Scandinavica, 52(5), 257–259.",
  "Kementerian Kesehatan RI. (2012). Pedoman Usaha Kesehatan Gigi Sekolah (UKGS). Jakarta: Direktorat Bina Gigi dan Kesehatan Jiwa, Kemenkes RI.",
  "Labaron, I., Margaretha, D. L., Zen, Y., Rizki, R., Mustopa, J., & Sumaji, J. N. (2022). Penilaian hasil pelatihan mengenal penyebab halitosis dan pencegahannya dengan pemeliharaan kesehatan gigi mulut pada warga Apartemen French Walk, Jakarta Utara. Jurnal Abdimas Kedokteran Terpadu, 1(1).",
  "Löe, H., Theilade, E., & Jensen, S. B. (1965). Experimental gingivitis in man. Journal of Periodontology, 36, 177–187.",
  "Madden, L., Hodman, D., & Harrison, P. (2026). Halitosis: Aetiology, diagnosis and management strategies. British Dental Journal, 241, 741–750. https://doi.org/10.1038/s41415-026-0181-y",
  "Murakami, S., et al. (2018). Dental plaque-induced gingival conditions. Journal of Periodontology, 89(Suppl 1), S17–S27.",
  "National Institute of Dental and Craniofacial Research. (2025). Periodontal (gum) disease. https://www.nidcr.nih.gov/health-info/gum-disease",
  "National Institute of Dental and Craniofacial Research. (2025). Tooth decay. https://www.nidcr.nih.gov/health-info/tooth-decay",
  "National Institute of Dental and Craniofacial Research. (2026). Fever blisters & canker sores. https://www.nidcr.nih.gov/health-info/fever-blisters-canker-sores",
  "Newman, M. G., Takei, H. H., Klokkevold, P. R., & Carranza, F. A. (2019). Newman and Carranza's Clinical Periodontology (13th ed.). Elsevier.",
  "National Health Service. (2024). Bad breath. https://www.nhs.uk/symptoms/bad-breath/",
  "Novia D. P. Rasni dan Johanna A. Khoman (2021). Penatalaksanaan Hipersensitivitas Dentin. (2021). E-GiGi, 9(2), 133-138.",
  "Putri, M. H., Herijulianti, E., & Nurjannah, N. (2010). Ilmu pencegahan penyakit jaringan keras dan jaringan pendukung gigi. EGC. ISBN 978-979-044-122-4.",
  "Porter, S. R., Hegarty, A., Kaliakatsou, F., Hodgson, T. A., & Scully, C. (2000). Recurrent aphthous stomatitis. Clinics in Dermatology, 18(5), 569–578.",
  "Quirynen, M., Zhao, H., & van Steenberghe, D. (2004). Review of the treatment strategies for oral malodour. Clinical Oral Investigations, 8(1), 1–10.",
  "Rasni, N. D. P., & Khoman, J. A. (2021). Penatalaksanaan hipersensitivitas dentin. e-GiGi, 9(2), 133–138. https://doi.org/10.35790/eg.9.2.2021.33885",
  "Sangnes, G., & Gjermo, P. (1976). Prevalence of oral soft and hard tissue lesions related to mechanical toothcleansing procedures. Community Dentistry and Oral Epidemiology, 4(2), 77–83.",
  "Sari, M. R., Siahaan, M. S., Putriwijaya, F. D., & Sumarjiansyah, N. A. (2023). Keterampilan teknik menyikat gigi metode Fone’s pada anak melalui penyuluhan video edukasi. Journal of Oral Health Care, 11(1), 36–42",
  "Scully, C., & Greenman, J. (2008). Halitosis (breath odor). Periodontology 2000, 48, 66–75. https://doi.org/10.1111/j.1600-0757.2008.00266.x",
  "Scully, C., & Porter, S. (2008). Oral mucosal disease: recurrent aphthous stomatitis. British Journal of Oral and Maxillofacial Surgery, 46(3), 198–206. https://doi.org/10.1016/j.bjoms.2007.07.201",
  "Selwitz, R. H., Ismail, A. I., & Pitts, N. B. (2007). Dental caries. The Lancet, 369(9555), 51–59.",
  "Tarigan, R. (2013). Karies gigi (Edisi ke-2). EGC. ISBN 978-979-044-419-5.",
  "Tonzetich, J. (1977). Production and origin of oral malodor: A review of mechanisms and methods of analysis. Journal of Periodontology, 48(1), 13–20.",
  "van der Weijden, G. A., & Slot, D. E. (2011). Oral hygiene in the prevention of periodontal diseases: The evidence. Periodontology 2000, 55(1), 104–123.",
  "West, N. X., Seong, J., & Davies, M. (2015). Dentine hypersensitivity. Monographs in Oral Science, 25, 108–122.",
  "Wilkins, E. M. (2017). Clinical Practice of the Dental Hygienist (12th ed.). Lippincott Williams & Wilkins.",
  "World Health Organization. (2025a, August 14). Sugars and dental caries. https://www.who.int/news-room/fact-sheets/detail/sugars-and-dental-caries",
];
