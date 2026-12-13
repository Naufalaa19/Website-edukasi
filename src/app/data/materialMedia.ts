// Foto klinis dari Wikimedia Commons (lisensi terbuka) dan video YouTube per materi.
export interface MediaImage { src: string; alt: string; caption: string; by: string; license: string; url: string }
export interface MaterialMedia { hero: MediaImage; extras: MediaImage[]; video: { id: string; title: string; channel: string } }

export const materialMedia: Record<string, MaterialMedia> = {
  "karies-gigi": {
    "hero": {
      "src": "/img/klinis/cavity2.jpg",
      "alt": "Lubang karies berwarna kehitaman pada gigi geraham",
      "caption": "Karies gigi: lubang berwarna cokelat kehitaman pada permukaan gigi geraham.",
      "by": "Suyash.dwivedi",
      "license": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Dental_Caries_Cavity_2.JPG"
    },
    "extras": [
      {
        "src": "/img/klinis/caries2.jpg",
        "alt": "Karies pada dua gigi geraham",
        "caption": "Karies pada gigi geraham: permukaan kunyah tampak menghitam dan berlubang.",
        "by": "Ickyvickywiki",
        "license": "CC BY-SA 4.0",
        "url": "https://commons.wikimedia.org/wiki/File:Dental_Caries_.jpg"
      },
      {
        "src": "/img/klinis/comp2.jpg",
        "alt": "Karies dentin setelah tambalan lama dibuka",
        "caption": "Karies yang tampak setelah tambalan lama dibongkar: jaringan gigi berwarna kecokelatan di dalam lubang.",
        "by": "Albert",
        "license": "CC BY-SA 3.0",
        "url": "https://commons.wikimedia.org/wiki/File:Composite_resin_fillng_2.jpg"
      }
    ],
    "video": {
      "id": "dz80Wr7wM4s",
      "title": "AYO! CEGAH KARIES GIGI (GIGI BERLUBANG)",
      "channel": "PROMKESJATIM TV"
    }
  },
  "gingivitis": {
    "hero": {
      "src": "/img/klinis/ging.jpg",
      "alt": "Gingivitis pada gigi depan bawah",
      "caption": "Gingivitis: tepi gusi merah, bengkak, dan mudah berdarah, disertai plak serta karang gigi di leher gigi.",
      "by": "Roquex",
      "license": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Gingivitis.jpg"
    },
    "extras": [
      {
        "src": "/img/klinis/gingB.jpg",
        "alt": "Gusi meradang sebelum perawatan",
        "caption": "Gusi meradang disertai plak di tepi gusi sebelum perawatan.",
        "by": "Onetimeuseaccount",
        "license": "CC0",
        "url": "https://commons.wikimedia.org/wiki/File:Gingivitis-before.JPG"
      },
      {
        "src": "/img/klinis/gingA.jpg",
        "alt": "Gusi sehat setelah perawatan",
        "caption": "Gusi tampak lebih sehat setelah plak dan karang gigi dibersihkan dan kebersihan mulut dijaga.",
        "by": "Onetimeuseaccount",
        "license": "CC0",
        "url": "https://commons.wikimedia.org/wiki/File:Gingivitis-after.JPG"
      },
      {
        "src": "/img/klinis/plaque.jpg",
        "alt": "Plak gigi yang diwarnai larutan disclosing",
        "caption": "Plak yang diwarnai larutan disclosing (area merah muda-ungu) menumpuk di dekat garis gusi.",
        "by": "Ajeverett",
        "license": "CC BY-SA 4.0",
        "url": "https://commons.wikimedia.org/wiki/File:Post_plaque_disclosing.jpg"
      }
    ],
    "video": {
      "id": "Z8BckReJiRU",
      "title": "Gusi Sakit dan Berdarah? Hati-hati Gingivitis",
      "channel": "Radjak Hospital"
    }
  },
  "periodontitis": {
    "hero": {
      "src": "/img/klinis/perio.jpg",
      "alt": "Periodontitis kronis berat",
      "caption": "Periodontitis kronis berat: gusi turun, karang gigi banyak, dan gigi tampak bergeser.",
      "by": "Zeron AGUSTIN ZERON",
      "license": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Periodontitis_Cr%C3%B3nica_Severa.JPG"
    },
    "extras": [
      {
        "src": "/img/klinis/perio01.jpg",
        "alt": "Gusi menyusut dan karang gigi pada periodontitis",
        "caption": "Gusi menyusut dan karang gigi pada periodontitis kronis; gigi yang dicabut (B) memperlihatkan akar yang terbuka.",
        "by": "",
        "license": "CC BY 4.0",
        "url": "https://commons.wikimedia.org/wiki/File:Periodontitis_01.jpg"
      },
      {
        "src": "/img/klinis/migr.jpg",
        "alt": "Gigi depan bergeser akibat periodontitis",
        "caption": "Gigi depan bergeser dan renggang karena tulang penyangganya berkurang akibat periodontitis.",
        "by": "Bin im Garten",
        "license": "CC BY-SA 4.0",
        "url": "https://commons.wikimedia.org/wiki/File:Zahnwanderung_wegen_Periodontitis_OK_03.JPG"
      },
      {
        "src": "/img/klinis/paro1.jpg",
        "alt": "Gambaran rontgen pada periodontitis",
        "caption": "Gambaran rontgen pada kasus periodontitis.",
        "by": "",
        "license": "CC BY-SA 3.0",
        "url": "https://commons.wikimedia.org/wiki/File:Paro1.JPG"
      }
    ],
    "video": {
      "id": "eorv4aatt0g",
      "title": "Bedanya Gingivitis dan Periodontitis, Penanganannya Beda",
      "channel": "Dokter Gigi Wawan Sumantri"
    }
  },
  "sariawan": {
    "hero": {
      "src": "/img/klinis/aph1.jpg",
      "alt": "Sariawan pada mukosa bibir bagian dalam",
      "caption": "Sariawan: luka bulat dengan dasar putih-kekuningan dan tepi kemerahan pada mukosa mulut.",
      "by": "Genppy",
      "license": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Aphthous_ulcer.jpg"
    },
    "extras": [
      {
        "src": "/img/klinis/aph2.jpg",
        "alt": "Sariawan pada mukosa mulut",
        "caption": "Stomatitis aftosa: ulkus kecil berbentuk bulat dengan tepi kemerahan.",
        "by": "Fox9113",
        "license": "CC BY-SA 4.0",
        "url": "https://commons.wikimedia.org/wiki/File:Aphthous_stomatitis.jpg"
      },
      {
        "src": "/img/klinis/aph3.jpg",
        "alt": "Sariawan pada bibir bagian dalam",
        "caption": "Sariawan pada mukosa bibir bagian dalam, lokasi yang paling sering terkena.",
        "by": "Noorus",
        "license": "CC BY-SA 3.0",
        "url": "https://commons.wikimedia.org/wiki/File:Aphthous_ulcers_on_lip.jpg"
      },
      {
        "src": "/img/klinis/aph4.jpg",
        "alt": "Sariawan pada mukosa labial",
        "caption": "Sariawan pada mukosa labial (bibir bawah bagian dalam) yang ditandai lingkaran merah.",
        "by": "Farhan 9909",
        "license": "CC BY-SA 4.0",
        "url": "https://commons.wikimedia.org/wiki/File:Aphthous_stomatitis_on_the_labial_mucosa.jpg"
      }
    ],
    "video": {
      "id": "PffOnPWoUbQ",
      "title": "Sariawan: Penyebab, Gejala, Pengobatan, dan Pencegahan",
      "channel": "Halodoc"
    }
  },
  "bau-mulut": {
    "hero": {
      "src": "/img/klinis/tongue.jpg",
      "alt": "Lidah berselaput putih",
      "caption": "Lidah berselaput putih-keabuan (lapisan lidah kotor), salah satu sumber utama bau mulut.",
      "by": "Grook da oger",
      "license": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Langue_saburrale.jpg"
    },
    "extras": [
      {
        "src": "/img/klinis/calc.jpg",
        "alt": "Karang gigi pada gigi atas",
        "caption": "Karang gigi yang menumpuk di tepi gusi; salah satu penyebab bau mulut.",
        "by": "JonathanPulse",
        "license": "CC0",
        "url": "https://commons.wikimedia.org/wiki/File:Dental_Calculus.jpg"
      },
      {
        "src": "/img/klinis/plaque.jpg",
        "alt": "Plak gigi yang diwarnai larutan disclosing",
        "caption": "Plak yang diwarnai larutan disclosing (area merah muda-ungu) menumpuk di dekat garis gusi.",
        "by": "Ajeverett",
        "license": "CC BY-SA 4.0",
        "url": "https://commons.wikimedia.org/wiki/File:Post_plaque_disclosing.jpg"
      },
      {
        "src": "/img/klinis/caries2.jpg",
        "alt": "Karies pada dua gigi geraham",
        "caption": "Karies pada gigi geraham: permukaan kunyah tampak menghitam dan berlubang.",
        "by": "Ickyvickywiki",
        "license": "CC BY-SA 4.0",
        "url": "https://commons.wikimedia.org/wiki/File:Dental_Caries_.jpg"
      }
    ],
    "video": {
      "id": "p54U2SazIQA",
      "title": "Kenapa Mulut Saya Bau Terus?",
      "channel": "Indonesia Sehat | Kata Dokter"
    }
  },
  "gigi-sensitif": {
    "hero": {
      "src": "/img/klinis/abras.jpg",
      "alt": "Lekukan di leher gigi akibat abrasi",
      "caption": "Lekukan berbentuk baji di leher gigi membuat dentin terbuka sehingga gigi terasa ngilu.",
      "by": "Финитор",
      "license": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Dental_abrasion_klinovidny_de207.jpg"
    },
    "extras": [
      {
        "src": "/img/klinis/erosi.jpg",
        "alt": "Erosi email gigi",
        "caption": "Erosi email akibat paparan asam: gigi menipis dan dentin mudah terbuka.",
        "by": "Dr. A. Dickson",
        "license": "CC BY 2.5",
        "url": "https://commons.wikimedia.org/wiki/File:Tooth_erosion_caused_by_GERD.jpg"
      },
      {
        "src": "/img/klinis/perio01s.jpg",
        "alt": "Gusi menyusut dan akar gigi terbuka",
        "caption": "Gusi yang menyusut membuat akar gigi terbuka sehingga gigi lebih peka terhadap rangsangan.",
        "by": "",
        "license": "CC BY 4.0",
        "url": "https://commons.wikimedia.org/wiki/File:Periodontitis_01.jpg"
      },
      {
        "src": "/img/klinis/crack.jpg",
        "alt": "Gigi geraham yang retak",
        "caption": "Gigi geraham atas dengan retakan (ditunjukkan panah).",
        "by": "Shaimaa Abdellatif",
        "license": "CC BY-SA 4.0",
        "url": "https://commons.wikimedia.org/wiki/File:Cracked_tooth.jpg"
      },
      {
        "src": "/img/klinis/cavity2.jpg",
        "alt": "Lubang karies berwarna kehitaman pada gigi geraham",
        "caption": "Karies gigi: lubang berwarna cokelat kehitaman pada permukaan gigi geraham.",
        "by": "Suyash.dwivedi",
        "license": "CC BY-SA 4.0",
        "url": "https://commons.wikimedia.org/wiki/File:Dental_Caries_Cavity_2.JPG"
      }
    ],
    "video": {
      "id": "ui2BljSLkZs",
      "title": "Penyebab Gigi Ngilu dan Cara Mengatasinya",
      "channel": "Hello Sehat"
    }
  },
  "teknik-sikat-gigi": {
    "hero": {
      "src": "/img/klinis/childbrush.jpg",
      "alt": "Anak menyikat gigi",
      "caption": "Anak menyikat gigi; orang tua perlu mendampingi agar semua permukaan gigi tersikat.",
      "by": "Latrobebohs",
      "license": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Nepali_child_brushing_his_teeth.jpg"
    },
    "extras": [
      {
        "src": "/img/klinis/teach.jpg",
        "alt": "Peragaan cara menyikat gigi",
        "caption": "Peragaan langsung cara menyikat gigi oleh tenaga kesehatan.",
        "by": "Staff Sgt. David Gillespie",
        "license": "Public domain",
        "url": "https://commons.wikimedia.org/wiki/File:Toothbrush_teaching_1.jpg"
      },
      {
        "src": "/img/klinis/plaque.jpg",
        "alt": "Plak gigi yang diwarnai larutan disclosing",
        "caption": "Plak yang diwarnai larutan disclosing (area merah muda-ungu) menumpuk di dekat garis gusi.",
        "by": "Ajeverett",
        "license": "CC BY-SA 4.0",
        "url": "https://commons.wikimedia.org/wiki/File:Post_plaque_disclosing.jpg"
      }
    ],
    "video": {
      "id": "_lSRPCujbe4",
      "title": "Cara Menyikat Gigi dengan Teknik Fones dan Bass",
      "channel": "Mesi Arsita"
    }
  },
  "nutrisi-gigi": {
    "hero": {
      "src": "/img/klinis/caries2.jpg",
      "alt": "Karies pada dua gigi geraham",
      "caption": "Karies pada gigi geraham: permukaan kunyah tampak menghitam dan berlubang.",
      "by": "Ickyvickywiki",
      "license": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Dental_Caries_.jpg"
    },
    "extras": [
      {
        "src": "/img/klinis/nbc.jpg",
        "alt": "Karies luas akibat konsumsi gula",
        "caption": "Kerusakan gigi luas (rampant caries) yang dipicu paparan gula berulang.",
        "by": "Challiyan",
        "license": "CC BY-SA 4.0",
        "url": "https://commons.wikimedia.org/wiki/File:Nursing_bottle_caries.jpg"
      },
      {
        "src": "/img/klinis/cavity2.jpg",
        "alt": "Lubang karies berwarna kehitaman pada gigi geraham",
        "caption": "Karies gigi: lubang berwarna cokelat kehitaman pada permukaan gigi geraham.",
        "by": "Suyash.dwivedi",
        "license": "CC BY-SA 4.0",
        "url": "https://commons.wikimedia.org/wiki/File:Dental_Caries_Cavity_2.JPG"
      }
    ],
    "video": {
      "id": "EneH_fxHOGs",
      "title": "Makanan Manis Penyebab Karies Gigi pada Anak",
      "channel": "RS Pondok Indah"
    }
  },
  "fluorida-topikal": {
    "hero": {
      "src": "/img/klinis/fluor.jpg",
      "alt": "Aplikasi larutan fluoride pada gigi",
      "caption": "Aplikasi fluoride topikal: larutan fluoride dioleskan ke permukaan gigi dengan kuas kecil.",
      "by": "Odontoped-Ata",
      "license": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Use_of_fluoridated_solution.jpg"
    },
    "extras": [
      {
        "src": "/img/klinis/fluor2.jpg",
        "alt": "Tenaga kesehatan memberikan fluoride pada gigi anak",
        "caption": "Tenaga kesehatan membersihkan lalu mengoleskan fluoride pada gigi anak untuk memperkuat email.",
        "by": "",
        "license": "Public domain",
        "url": "https://commons.wikimedia.org/wiki/File:US_Navy_080818-N-9620B-009_U.S._Public_Health_Service_Lt._Cmdr._Gary_Brunette_cleans_and_applies_fluoride_to_the_teeth_of_a_young_Nicaraguan_boy_so_the_enamel_of_his_teeth_can_strengthen_over_time.jpg"
      }
    ],
    "video": {
      "id": "Ds4l314xEPA",
      "title": "Topikal Aplikasi Fluor",
      "channel": "FKG UNIMUS"
    }
  },
  "fissure-sealant": {
    "hero": {
      "src": "/img/klinis/fissure.jpg",
      "alt": "Alur dalam pada permukaan kunyah gigi geraham susu",
      "caption": "Alur (fisura) yang dalam pada permukaan kunyah gigi geraham susu, tempat plak mudah menumpuk.",
      "by": "Dr. Henning Storbeck",
      "license": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Versiegelungfissur.jpg"
    },
    "extras": [
      {
        "src": "/img/klinis/seal1.jpg",
        "alt": "Gigi geraham yang telah diberi sealant",
        "caption": "Gigi geraham atas yang permukaan kunyahnya telah ditutup sealant (glass ionomer).",
        "by": "Roquex",
        "license": "CC0",
        "url": "https://commons.wikimedia.org/wiki/File:Sealant_tooth.jpg"
      },
      {
        "src": "/img/klinis/seal2.jpg",
        "alt": "Sealant bening pada gigi geraham",
        "caption": "Sealant bening pada permukaan kunyah gigi geraham dan geraham kecil.",
        "by": "Roquex",
        "license": "CC0",
        "url": "https://commons.wikimedia.org/wiki/File:Adult_molars.jpg"
      }
    ],
    "video": {
      "id": "6-rZp5FyV10",
      "title": "Pit dan Fissure Sealant",
      "channel": "FKG UNIMUS"
    }
  },
  "periksa-dokter-gigi": {
    "hero": {
      "src": "/img/klinis/mirror.jpg",
      "alt": "Pemeriksaan gigi dengan kaca mulut",
      "caption": "Pemeriksaan gigi dengan kaca mulut dan alat periksa.",
      "by": "Jameswasswa",
      "license": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Dentist_Examining_Patient%E2%80%99s_Teeth_with_Dental_Mirror.jpg"
    },
    "extras": [
      {
        "src": "/img/klinis/kidexam.jpg",
        "alt": "Pemeriksaan gigi anak di klinik",
        "caption": "Pemeriksaan gigi anak di klinik gigi.",
        "by": "Miguel Angel Omaña Rojas",
        "license": "CC BY 4.0",
        "url": "https://commons.wikimedia.org/wiki/File:Dentist_in_Mexico_attending_a_child.jpg"
      },
      {
        "src": "/img/klinis/cavity2.jpg",
        "alt": "Lubang karies berwarna kehitaman pada gigi geraham",
        "caption": "Karies gigi: lubang berwarna cokelat kehitaman pada permukaan gigi geraham.",
        "by": "Suyash.dwivedi",
        "license": "CC BY-SA 4.0",
        "url": "https://commons.wikimedia.org/wiki/File:Dental_Caries_Cavity_2.JPG"
      },
      {
        "src": "/img/klinis/ging.jpg",
        "alt": "Gingivitis pada gigi depan bawah",
        "caption": "Gingivitis: tepi gusi merah, bengkak, dan mudah berdarah, disertai plak serta karang gigi di leher gigi.",
        "by": "Roquex",
        "license": "CC0",
        "url": "https://commons.wikimedia.org/wiki/File:Gingivitis.jpg"
      }
    ],
    "video": {
      "id": "az7xtk6b7sI",
      "title": "Pentingnya Pemeriksaan Gigi Setiap 6 Bulan Sekali",
      "channel": "Unpad"
    }
  },
  "perawatan-karies": {
    "hero": {
      "src": "/img/klinis/comp1.jpg",
      "alt": "Gigi geraham dengan tambalan lama dan karies",
      "caption": "Gigi geraham bawah dengan tambalan lama dan karies sekunder sebelum dirawat.",
      "by": "Albert",
      "license": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Composite_resin_fillng_1.jpg"
    },
    "extras": [
      {
        "src": "/img/klinis/comp2.jpg",
        "alt": "Karies dentin setelah tambalan lama dibuka",
        "caption": "Karies yang tampak setelah tambalan lama dibongkar: jaringan gigi berwarna kecokelatan di dalam lubang.",
        "by": "Albert",
        "license": "CC BY-SA 3.0",
        "url": "https://commons.wikimedia.org/wiki/File:Composite_resin_fillng_2.jpg"
      },
      {
        "src": "/img/klinis/comp3.jpg",
        "alt": "Gigi setelah ditambal komposit",
        "caption": "Hasil akhir tambalan komposit: bentuk permukaan kunyah gigi dipulihkan.",
        "by": "Albert",
        "license": "CC BY-SA 3.0",
        "url": "https://commons.wikimedia.org/wiki/File:Composite_resin_fillng_3.jpg"
      },
      {
        "src": "/img/klinis/restor.jpg",
        "alt": "Penambalan gigi dengan bonding komposit",
        "caption": "Penambalan gigi dengan bahan komposit: kondisi gigi sebelum dan sesudah restorasi.",
        "by": "Jeffrey Dorfman",
        "license": "CC BY-SA 3.0",
        "url": "https://commons.wikimedia.org/wiki/File:Dental_Restoration.jpg"
      },
      {
        "src": "/img/klinis/curing.jpg",
        "alt": "Lampu penyinaran untuk mengeraskan tambalan",
        "caption": "Lampu penyinaran (light-curing) mengeraskan bahan tambalan komposit di mulut pasien.",
        "by": "Shixart1985",
        "license": "CC BY 2.0",
        "url": "https://commons.wikimedia.org/wiki/File:Dentist_using_dental_equipment_on_patient_in_clinic_during_routine_check-up.jpg"
      }
    ],
    "video": {
      "id": "tC_w0xWXg2A",
      "title": "Ini Dia Proses Tambal Gigi",
      "channel": "Radjak Hospital"
    }
  },
  "perawatan-gusi": {
    "hero": {
      "src": "/img/klinis/scaling.jpg",
      "alt": "Prosedur scaling gigi",
      "caption": "Scaling: pembersihan karang gigi oleh dokter gigi.",
      "by": "",
      "license": "CC BY 2.5",
      "url": "https://commons.wikimedia.org/wiki/File:Tooth_scaling_9301.JPG"
    },
    "extras": [
      {
        "src": "/img/klinis/scaler.jpg",
        "alt": "Alat scaler untuk karang gigi",
        "caption": "Alat scaler yang dipakai dokter gigi untuk melepas karang gigi.",
        "by": "RosarioVanTulpe",
        "license": "CC BY-SA 3.0",
        "url": "https://commons.wikimedia.org/wiki/File:Dental_instrument_to_remove_Calculus_5.JPG"
      },
      {
        "src": "/img/klinis/calc3.jpg",
        "alt": "Karang gigi dengan gusi meradang",
        "caption": "Karang gigi menumpuk di leher gigi dan gusi di sekitarnya tampak meradang.",
        "by": "",
        "license": "Public domain",
        "url": "https://commons.wikimedia.org/wiki/File:Calculus-3.jpg"
      },
      {
        "src": "/img/klinis/gingBA3.jpg",
        "alt": "Gusi sebelum dan sesudah pembersihan karang gigi",
        "caption": "Gusi sebelum (atas) dan sesudah (bawah) pembersihan karang gigi dan perawatan gusi.",
        "by": "Onetimeuseaccount",
        "license": "CC0",
        "url": "https://commons.wikimedia.org/wiki/File:Gingivitis-before-and-after-3.jpg"
      }
    ],
    "video": {
      "id": "9kT7gvsp4G4",
      "title": "Proses Pembersihan Karang Gigi",
      "channel": "Dokter Gigi Tri Putra"
    }
  },
  "perawatan-sariawan": {
    "hero": {
      "src": "/img/klinis/aph3.jpg",
      "alt": "Sariawan pada bibir bagian dalam",
      "caption": "Sariawan pada mukosa bibir bagian dalam, lokasi yang paling sering terkena.",
      "by": "Noorus",
      "license": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Aphthous_ulcers_on_lip.jpg"
    },
    "extras": [
      {
        "src": "/img/klinis/aph1.jpg",
        "alt": "Sariawan pada mukosa bibir bagian dalam",
        "caption": "Sariawan: luka bulat dengan dasar putih-kekuningan dan tepi kemerahan pada mukosa mulut.",
        "by": "Genppy",
        "license": "CC BY-SA 3.0",
        "url": "https://commons.wikimedia.org/wiki/File:Aphthous_ulcer.jpg"
      },
      {
        "src": "/img/klinis/aph2.jpg",
        "alt": "Sariawan pada mukosa mulut",
        "caption": "Stomatitis aftosa: ulkus kecil berbentuk bulat dengan tepi kemerahan.",
        "by": "Fox9113",
        "license": "CC BY-SA 4.0",
        "url": "https://commons.wikimedia.org/wiki/File:Aphthous_stomatitis.jpg"
      }
    ],
    "video": {
      "id": "0QU0ckXNlTY",
      "title": "Cara Mengobati Sariawan",
      "channel": "Ini Kata Dokter"
    }
  },
  "perawatan-halitosis": {
    "hero": {
      "src": "/img/klinis/tongue.jpg",
      "alt": "Lidah berselaput putih",
      "caption": "Lidah berselaput putih-keabuan (lapisan lidah kotor), salah satu sumber utama bau mulut.",
      "by": "Grook da oger",
      "license": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Langue_saburrale.jpg"
    },
    "extras": [
      {
        "src": "/img/klinis/tclean.jpg",
        "alt": "Pembersih lidah",
        "caption": "Pembersih lidah (tongue cleaner) untuk membersihkan permukaan lidah.",
        "by": "creator, Enver Shillova",
        "license": "Public domain",
        "url": "https://commons.wikimedia.org/wiki/File:Wooshy_Tongue_Cleaner.jpg"
      },
      {
        "src": "/img/klinis/plaque.jpg",
        "alt": "Plak gigi yang diwarnai larutan disclosing",
        "caption": "Plak yang diwarnai larutan disclosing (area merah muda-ungu) menumpuk di dekat garis gusi.",
        "by": "Ajeverett",
        "license": "CC BY-SA 4.0",
        "url": "https://commons.wikimedia.org/wiki/File:Post_plaque_disclosing.jpg"
      }
    ],
    "video": {
      "id": "TYwOfWZVnz0",
      "title": "Cara Membersihkan Lidah, Kebiasaan Baik untuk Cegah Bau Mulut",
      "channel": "KOMPASTV"
    }
  },
  "perawatan-gigi-sensitif": {
    "hero": {
      "src": "/img/klinis/crack.jpg",
      "alt": "Gigi geraham yang retak",
      "caption": "Gigi geraham atas dengan retakan (ditunjukkan panah).",
      "by": "Shaimaa Abdellatif",
      "license": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Cracked_tooth.jpg"
    },
    "extras": [
      {
        "src": "/img/klinis/cavity2.jpg",
        "alt": "Lubang karies berwarna kehitaman pada gigi geraham",
        "caption": "Karies gigi: lubang berwarna cokelat kehitaman pada permukaan gigi geraham.",
        "by": "Suyash.dwivedi",
        "license": "CC BY-SA 4.0",
        "url": "https://commons.wikimedia.org/wiki/File:Dental_Caries_Cavity_2.JPG"
      },
      {
        "src": "/img/klinis/comp3.jpg",
        "alt": "Gigi setelah ditambal komposit",
        "caption": "Hasil akhir tambalan komposit: bentuk permukaan kunyah gigi dipulihkan.",
        "by": "Albert",
        "license": "CC BY-SA 3.0",
        "url": "https://commons.wikimedia.org/wiki/File:Composite_resin_fillng_3.jpg"
      },
      {
        "src": "/img/klinis/abras.jpg",
        "alt": "Lekukan di leher gigi akibat abrasi",
        "caption": "Lekukan berbentuk baji di leher gigi membuat dentin terbuka sehingga gigi terasa ngilu.",
        "by": "Финитор",
        "license": "CC BY-SA 3.0",
        "url": "https://commons.wikimedia.org/wiki/File:Dental_abrasion_klinovidny_de207.jpg"
      }
    ],
    "video": {
      "id": "vnweLwQ6gno",
      "title": "Gigi Sensitif? Ini yang Harus Dilakukan!",
      "channel": "Sentra Medika Hospital Group"
    }
  },
  "tumbuh-gigi-anak": {
    "hero": {
      "src": "/img/klinis/mixed.jpg",
      "alt": "Gigi campuran pada anak",
      "caption": "Gigi campuran pada anak sekitar 8,5 tahun: gigi susu dan gigi tetap ada bersamaan.",
      "by": "Roquex",
      "license": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:MixedDentition.jpg"
    },
    "extras": [
      {
        "src": "/img/klinis/teething.jpg",
        "alt": "Gusi bayi saat gigi akan tumbuh",
        "caption": "Gusi bayi tampak kemerahan dan bengkak saat gigi susu akan tumbuh.",
        "by": "Daniel Schwen",
        "license": "CC BY-SA 4.0",
        "url": "https://commons.wikimedia.org/wiki/File:Teething.jpg"
      },
      {
        "src": "/img/klinis/decid.jpg",
        "alt": "Gigi susu pada anak 6 tahun",
        "caption": "Gigi susu pada anak 6 tahun; sebagian gigi seri sudah tanggal.",
        "by": "",
        "license": "CC BY-SA 3.0",
        "url": "https://commons.wikimedia.org/wiki/File:Deciduous_teeth_by_David_Shankbone_new.jpg"
      },
      {
        "src": "/img/klinis/lost.jpg",
        "alt": "Gigi susu yang tanggal",
        "caption": "Gigi susu yang tanggal pada anak 7 tahun; gigi tetap akan tumbuh menggantikannya.",
        "by": "",
        "license": "CC BY-SA 3.0",
        "url": "https://commons.wikimedia.org/wiki/File:ToothLost-2917.jpg"
      },
      {
        "src": "/img/klinis/adult.jpg",
        "alt": "Susunan gigi tetap rahang atas",
        "caption": "Susunan gigi tetap rahang atas yang lengkap, termasuk gigi geraham bungsu.",
        "by": "Roquex",
        "license": "CC0",
        "url": "https://commons.wikimedia.org/wiki/File:DientesSuperiores.jpg"
      }
    ],
    "video": {
      "id": "Ma1qzp6DTBA",
      "title": "Mengenal Tahapan Tumbuh Gigi Anak: Panduan Lengkap untuk Orangtua",
      "channel": "Berita Seputar Anak"
    }
  }
};
