import type { Issue } from "./types";

const CURRENT_DATE = "2026-11-21";
const REAL_NOTE =
  "Konten isu dan berita disusun berdasarkan peristiwa nyata dan data resmi dari lembaga terkait.";

export const ISSUES: Issue[] = [
  {
    id: "nikel-morowali-2025",
    headline: "Kemajuan Industri Nikel di Morowali: Antara Pertumbuhan Ekonomi dan Ancaman Lingkungan",
    summary:
      "Perkembangan pesat industri nikel di Morowali melalui hilirisasi membawa peluang ekonomi besar, namun juga memicu berbagai persoalan lingkungan serius seperti pengelolaan limbah, kualitas udara, serta tekanan terhadap daya dukung lingkungan.",
    category: "lingkungan",
    provinces: ["Sulawesi Tengah"],
    locationLabel: "Kawasan industri nikel Indonesia Morowali Industrial Park (IMIP), Kecamatan Bahodopi, Kabupaten Morowali, Sulawesi Tengah",
    coords: [122.15, -2.83],
    eventDate: "2025-05-30",
    publishedAt: "2025-05-30",
    lastChecked: CURRENT_DATE,
    status: "aktif",
    verificationNote: REAL_NOTE,
    images: [
      {
        url: "/images/issues/morowali-1.png",
        caption: "Kawasan pengolahan nikel di IMIP Morowali. (Sumber: http://iucn.nl)"
      },
      {
        url: "/images/issues/morowali-2.png",
        caption: "Aktivitas di sekitar kawasan industri ekstraktif. (Sumber: http://kontan.co.id)"
      }
    ],
    article: [
      "Pernah terpikir dari mana bahan untuk membuat baterai kendaraan listrik berasal? Salah satunya adalah nikel, mineral yang banyak dibutuhkan dalam industri modern. Di Indonesia, Morowali, Sulawesi Tengah, menjadi salah satu pusat pengolahan nikel yang berkembang pesat.",
      "Kehadiran kawasan industri IMIP membawa berbagai peluang, mulai dari investasi, lapangan pekerjaan, hingga peningkatan kegiatan ekonomi. Perkembangan ini merupakan bagian dari kebijakan hilirisasi, yaitu mengolah bahan tambang di dalam negeri agar memiliki nilai jual lebih tinggi. Namun, di balik kemajuan tersebut, terdapat persoalan lingkungan yang perlu diperhatikan.",
      "Pada 30 Mei 2025, Menteri Lingkungan Hidup melakukan pemeriksaan langsung di kawasan IMIP. Pemerintah menemukan sejumlah persoalan, seperti pengelolaan sampah yang belum sesuai ketentuan, pengelolaan air limbah, serta penanganan slag dan tailing yang perlu diperbaiki. Pemeriksaan lanjutan pada Juni 2025 juga menyoroti persoalan kualitas udara dan pengelolaan lingkungan di kawasan tersebut.",
      "Persoalan ini dapat terjadi ketika perkembangan industri tidak diikuti pengawasan dan fasilitas pengelolaan lingkungan yang memadai. Kajian BRIN juga menyoroti tantangan tata kelola industri nikel, termasuk keadilan sosial dan perlindungan lingkungan. Sementara itu, CELIOS mengingatkan bahwa perkembangan industri ekstraktif di Sulawesi memberikan tekanan besar terhadap daya dukung lingkungan.",
      "Pemerintah telah memiliki aturan untuk mengendalikan dampak kegiatan pertambangan, salah satunya Undang-Undang Nomor 3 Tahun 2020. Aturan tersebut mewajibkan perusahaan menerapkan pengelolaan lingkungan, pemantauan, serta reklamasi lahan bekas tambang. Pemerintah juga dapat memberikan sanksi administratif maupun melakukan proses hukum apabila ditemukan pelanggaran.",
      "## Apa hubungannya dengan Indonesia Emas 2045?",
      "Industri nikel memiliki peluang besar untuk mendukung kemajuan ekonomi Indonesia menuju 2045. Melalui hilirisasi, Indonesia dapat mengembangkan industri modern, meningkatkan nilai sumber daya alam, dan membuka lapangan pekerjaan. Namun, kemajuan tidak cukup diukur dari banyaknya pabrik atau besarnya investasi. Lingkungan yang sehat dan kesejahteraan masyarakat juga harus menjadi perhatian. Karena itu, pengawasan industri, pengelolaan limbah, pemantauan kualitas air dan udara, serta pemulihan lahan perlu dilakukan secara serius. Dengan begitu, pembangunan industri dapat memberikan manfaat tanpa mengorbankan kehidupan generasi mendatang."
    ],
    emas2045:
      "Industri nikel memiliki peluang strategis untuk mendukung ekonomi Indonesia menuju 2045 melalui hilirisasi. Namun, visi Indonesia Emas tidak akan tercapai secara berkelanjutan jika pertumbuhan ekonomi mengorbankan kelestarian lingkungan dan kesehatan masyarakat sekitar kawasan industri.",
    sources: [
      { name: "Kementerian Lingkungan Hidup – Sidak Kawasan Industri Nikel di Morowali", url: "https://kemenlh.go.id/news/detail/negara-tidak-boleh-lengah-menteri-lh-sidak-kawasan-industri-nikel-di-morowali-temukan-pelanggaran-lingkungan-serius?utm_source", kind: "lembaga resmi", note: "Laporan sidak resmi Menteri LH pada 30 Mei 2025." },
      { name: "BRIN – Tata Kelola Industri Nikel", url: "https://www.brin.go.id/news/127698/tata-kelola-industri-nikel-antara-dorongan-investasi-dan-tantangan-keadilan-sosial-lingkungan?utm_source", kind: "lembaga riset", note: "Kajian terkait tantangan tata kelola dan keadilan sosial." },
      { name: "CELIOS – Kajian Daya Dukung Lingkungan Sulawesi", url: "https://celios.co.id/publications/sulawesi-has-exceeded-its-environmental-carrying-capacity-as-extractive-industries-continue-to-expand?utm_source", kind: "lembaga riset", note: "Analisis tekanan industri ekstraktif terhadap daya dukung lingkungan." }
    ],
    quiz: [
      { question: "Apa tujuan utama dari kebijakan hilirisasi industri nikel di Indonesia?", options: ["Mengirim seluruh bahan mentah ke luar negeri tanpa diolah", "Mengolah bahan tambang di dalam negeri agar memiliki nilai jual yang lebih tinggi", "Menghentikan seluruh kegiatan pertambangan secara total", "Menurunkan jumlah lapangan pekerjaan di sektor industri"], correct: 1, explanation: "Kebijakan hilirisasi bertujuan untuk mengolah bahan mentah di dalam negeri terlebih dahulu agar memberikan nilai tambah ekonomi yang lebih besar bagi Indonesia." },
      { question: "Berdasarkan sidak Menteri Lingkungan Hidup pada 30 Mei 2025, apa salah satu persoalan yang ditemukan di kawasan IMIP Morowali?", options: ["Pengelolaan sampah, air limbah, serta penanganan slag dan tailing yang belum sesuai ketentuan", "Kawasan industri yang ditutup total secara permanen", "Tidak adanya aktivitas ekonomi sama sekali di wilayah tersebut", "Penurunan jumlah kendaraan listrik secara drastis"], correct: 0, explanation: "Pemerintah menemukan beberapa persoalan operasional lingkungan seperti pengelolaan sampah, air limbah, dan penanganan sisa pemurnian yang perlu diperbaiki." },
      { question: "Bagaimana cara menyeimbangkan antara kemajuan industri nikel dan visi Indonesia Emas 2045?", options: ["Fokus mengejar keuntungan ekonomi saja tanpa memedulikan dampak lingkungan", "Mengabaikan aturan perundang-undangan yang berlaku demi investasi cepat", "Menggabungkan pertumbuhan ekonomi dengan pengawasan ketat, pengelolaan limbah, dan perlindungan lingkungan hidup", "Menutup semua akses pendidikan bagi masyarakat sekitar tambang"], correct: 2, explanation: "Visi Indonesia Emas 2045 harus dicapai secara berkelanjutan, di mana pertumbuhan ekonomi berjalan seiring dengan perlindungan lingkungan yang sehat." }
    ]
  },
  {
    id: "tanah-adat-pekurehua-poso",
    headline: "Ketika Tanah Adat Menjadi Persoalan: Perjuangan Masyarakat To Pekurehua di Poso",
    summary:
      "Alih kelola lahan bekas HGU kepada Badan Bank Tanah di wilayah adat To Pekurehua, Poso, memicu penolakan warga hingga berujung pada persoalan sosial dan hukum.",
    category: "sosial",
    provinces: ["Sulawesi Tengah"],
    locationLabel: "Wilayah adat To Pekurehua, Desa Watutau, Lore Timur & Lore Peore, Kabupaten Poso, Sulawesi Tengah",
    coords: [120.32, -1.35],
    eventDate: "2023-01-01",
    publishedAt: "2026-06-20",
    lastChecked: CURRENT_DATE,
    status: "aktif",
    verificationNote: REAL_NOTE,
    images: [
      {
        url: "/images/issues/poso-1.png",
        caption: "Wilayah adat To Pekurehua di Kabupaten Poso. (Sumber: http://benua.id)"
      }
    ],
    article: [
      "Bagi sebagian orang, tanah mungkin hanya dianggap sebagai tempat untuk membangun rumah atau mendirikan bangunan. Namun, bagi masyarakat adat To Pekurehua di Kabupaten Poso, Sulawesi Tengah, tanah memiliki arti yang jauh lebih besar. Tanah merupakan tempat tinggal, sumber penghasilan, sekaligus bagian dari sejarah dan budaya yang telah dijaga secara turun-temurun.",
      "Persoalan mulai muncul ketika lahan yang selama ini dimanfaatkan masyarakat masuk dalam pengelolaan Badan Bank Tanah. Lahan tersebut merupakan bekas Hak Guna Usaha (HGU) PT Sandabi Indah Lestari. HGU sendiri merupakan hak untuk mengusahakan tanah dalam jangka waktu tertentu, misalnya untuk kegiatan perkebunan. Setelah masa HGU berakhir pada 2022, pengelolaan tanah tersebut kemudian beralih kepada Badan Bank Tanah melalui Hak Pengelolaan (HPL).",
      "Sejak awal 2023, Badan Bank Tanah mulai memasang patok pembatas dan papan penanda di wilayah tersebut. Tindakan ini mendapat keberatan dari masyarakat karena sebagian lahan masih digunakan untuk bertani, berkebun, dan menjalankan kegiatan sehari-hari. Bagi warga, tanah itu bukanlah lahan kosong, melainkan ruang hidup yang telah mereka manfaatkan selama bertahun-tahun.",
      "Persoalan ini semakin terlihat pada 31 Juli 2024 ketika warga Desa Watutau berkumpul untuk menyampaikan keberatan terhadap pemasangan patok. Peristiwa tersebut kemudian berlanjut menjadi perkara hukum setelah sejumlah warga mencabut patok dan papan milik Badan Bank Tanah. Hal ini menunjukkan bahwa perbedaan pandangan mengenai status dan penguasaan tanah telah berkembang menjadi persoalan sosial sekaligus hukum.",
      "Dampaknya tidak hanya berkaitan dengan batas wilayah. Ketidakpastian penggunaan lahan dapat mengganggu kegiatan pertanian dan perkebunan yang menjadi sumber penghasilan masyarakat. Tanah tersebut juga memiliki nilai budaya, mulai dari tempat tinggal, lahan pangan, hingga kawasan yang berkaitan dengan sejarah dan tradisi masyarakat adat. Bahkan, laporan pemerintah daerah menyebutkan bahwa wilayah yang dipersoalkan mencakup permukiman, sawah, kebun, padang penggembalaan, serta situs budaya.",
      "## Bagaimana pemerintah dan pihak terkait menanggapi persoalan ini?",
      "Badan Bank Tanah dibentuk untuk menjamin ketersediaan tanah bagi kepentingan umum, pembangunan, dan pemerataan ekonomi. Namun, penelitian Universitas Gadjah Mada pada 2025 menemukan bahwa proses perolehan tanah bekas HGU di Poso telah mengikuti prosedur yang berlaku, tetapi pelibatan masyarakat secara bermakna masih terbatas. Perbedaan pandangan mengenai status tanah inilah yang menjadi salah satu tantangan dalam penyelesaiannya.",
      "Pada 29 Desember 2025, Gubernur Sulawesi Tengah mengirimkan permintaan kepada Menteri ATR/BPN untuk melakukan enclave, yaitu mengeluarkan bagian wilayah tertentu dari area pengelolaan Badan Bank Tanah. Permintaan tersebut berkaitan dengan lahan yang mencakup permukiman, perkebunan, sawah, dan wilayah penting bagi kehidupan masyarakat adat.",
      "Perkembangan lainnya terjadi pada 4 Maret 2026. Pengadilan Negeri Poso menjatuhkan putusan pemaafan hakim (judicial pardon) terhadap seorang warga dalam perkara pencabutan patok di Desa Watutau. Hakim menyatakan terdakwa terbukti melakukan tindak pidana, tetapi tidak menjatuhkan hukuman dengan mempertimbangkan konteks sosial dan tujuan pemidanaan. Putusan ini merupakan bagian dari perkara pidana, bukan penyelesaian akhir atas seluruh sengketa tanah masyarakat To Pekurehua."
    ],
    emas2045:
      "Indonesia Emas 2045 bukan hanya tentang pembangunan gedung tinggi, jalan modern, atau pertumbuhan ekonomi. Kemajuan juga harus memastikan masyarakat dapat hidup sejahtera dan memperoleh perlindungan haknya. Persoalan To Pekurehua menjadi pengingat bahwa pembangunan perlu memperhatikan keberadaan masyarakat adat, sejarah wilayah, dan sumber penghidupan mereka.",
    sources: [
      { name: "Repositori UGM – Penelitian Pengelolaan Tanah Bekas HGU", url: "https://etd.repository.ugm.ac.id/penelitian/detail/264007?utm_source", kind: "lembaga riset", note: "Penelitian terkait prosedur perolehan tanah dan pelibatan masyarakat." },
      { name: "Pengadilan Negeri Poso – Putusan Pemaafan Hakim", url: "https://pn-poso.go.id/pnposo/index.php/en/berita/berita-terkini/441-pn-poso-jatuhkan-putusan-pemaafan-hakim-judicial-pardon-dalam-perkara-konflik-tanah-di-desa-watutau?utm_source", kind: "lembaga resmi", note: "Informasi putusan judicial pardon perkara patok Desa Watutau." },
      { name: "Mongabay Indonesia – Menyoal Bank Tanah di Wilayah Adat Pekurehua", url: "https://mongabay.co.id/2026/06/20/menyoal-bank-tanah-di-wilayah-adat-pekurehua/?utm_source", kind: "media", note: "Liputan mendalam konflik tanah adat dan respons pemerintah." },
      { name: "Satgas PKA Sulteng – Permintaan Enclave oleh Gubernur", url: "https://satgaspka.sultengprov.go.id/berita/perampasan-tanah-adat-di-poso-gubernur-sulteng-minta-menteri-atrbpn-lakukan-enclave-1?utm_source", kind: "lembaga resmi", note: "Permintaan enclave wilayah adat kepada Menteri ATR/BPN." }
    ],
    quiz: [
      { question: "Apa arti tanah bagi masyarakat adat To Pekurehua di Poso?", options: ["Hanya sekadar komoditas jual beli tanah kosong", "Tempat tinggal, sumber penghasilan, serta bagian dari sejarah dan budaya turun-temurun", "Area khusus yang tidak pernah disentuh aktivitas manusia", "Kawasan industri modern yang baru"], correct: 1, explanation: "Bagi masyarakat adat To Pekurehua, tanah adalah ruang hidup, sumber penghasilan, serta bagian dari sejarah dan tradisi." },
      { question: "Dari mana asal usul lahan yang kini masuk dalam pengelolaan Badan Bank Tanah di wilayah tersebut?", options: ["Pembukaan hutan baru secara liar", "Bekas Hak Guna Usaha (HGU) PT Sandabi Indah Lestari yang telah berakhir masa berlakunya", "Tanah militer milik negara", "Wilayah reklamasi pantai"], correct: 1, explanation: "Lahan tersebut merupakan bekas Hak Guna Usaha (HGU) PT Sandabi Indah Lestari yang masa berlakunya berakhir pada tahun 2022." },
      { question: "Apa langkah yang diambil oleh Gubernur Sulawesi Tengah pada 29 Desember 2025 terkait wilayah tersebut?", options: ["Meminta Menteri ATR/BPN untuk melakukan enclave (mengeluarkan wilayah permukiman/kebun warga dari Bank Tanah)", "Menutup seluruh akses jalan menuju desa", "Mengubah seluruh wilayah adat menjadi kawasan pabrik", "Mengusir seluruh warga desa secara paksa"], correct: 0, explanation: "Gubernur Sulteng meminta Menteri ATR/BPN melakukan enclave untuk mengeluarkan permukiman, sawah, dan kebun warga dari area Badan Bank Tanah." }
    ]
  },
  {
    id: "pekerja-informal-sulsel",
    headline: "Banyak Bekerja, Belum Tentu Sejahtera: Tantangan Pekerja Informal di Sulawesi Selatan",
    summary:
      "Mayoritas penduduk bekerja di sektor informal di Sulawesi Selatan menghadapi tantangan kestabilan pendapatan dan jaminan sosial, meski memegang peran besar dalam perekonomian.",
    category: "ekonomi",
    provinces: ["Sulawesi Selatan"],
    locationLabel: "Seluruh wilayah provinsi Sulawesi Selatan",
    coords: [119.7, -3.6],
    eventDate: "2025-11-01",
    publishedAt: "2026-02-05",
    lastChecked: CURRENT_DATE,
    status: "aktif",
    verificationNote: REAL_NOTE,
    images: [
      {
        url: "/images/issues/sulsel-1.png",
        caption: "Aktivitas pekerja sektor informal di Sulawesi Selatan. (Sumber: http://sulawesi.bisnis.com)"
      },
      {
        url: "/images/issues/sulsel-2.png",
        caption: "Pasar dan pusat kegiatan ekonomi kerakyatan. (Sumber: http://wartabulukumba.pikiran-rakyat.com)"
      }
    ],
    article: [
      "Setiap hari, ada banyak orang yang bekerja untuk memenuhi kebutuhan hidupnya. Ada yang berangkat ke kantor, bekerja di perusahaan, berjualan di pasar, bertani, hingga menjalankan usaha kecil dari rumah. Meski pekerjaannya berbeda-beda, semua memiliki tujuan yang sama, yaitu mendapatkan penghasilan untuk memenuhi kebutuhan sehari-hari.",
      "Di Sulawesi Selatan, banyak masyarakat menggantungkan penghasilan dari pekerjaan informal. Sederhananya, pekerjaan informal adalah pekerjaan yang biasanya dilakukan secara mandiri atau tanpa ikatan kerja tetap dengan perusahaan. Contohnya adalah pedagang kecil, petani, pekerja lepas, dan pemilik usaha rumahan.",
      "Berdasarkan data Badan Pusat Statistik (BPS), pada November 2025 terdapat sekitar 2,77 juta orang atau 58,82% penduduk bekerja di Sulawesi Selatan yang berada dalam sektor informal. Sementara itu, pekerja formal berjumlah sekitar 1,94 juta orang atau 41,18%. Angka ini menunjukkan bahwa sebagian besar masyarakat yang bekerja di Sulawesi Selatan mencari penghasilan melalui pekerjaan informal.",
      "Lalu, mengapa banyak orang bekerja di sektor informal? Ada beberapa hal yang bisa menjadi penyebabnya. Tidak semua orang memiliki kesempatan untuk mendapatkan pekerjaan tetap di perusahaan. Selain itu, pendidikan dan keterampilan juga dapat memengaruhi pilihan pekerjaan seseorang. Bagi pedagang, misalnya, penghasilan bisa berubah tergantung banyaknya pembeli. Sementara itu, pendapatan petani dapat dipengaruhi oleh hasil panen dan kondisi lingkungan.",
      "Meski bisa menjadi sumber penghasilan, pekerjaan informal juga memiliki tantangan tersendiri. Sebagian pekerja tidak selalu mendapatkan penghasilan yang sama setiap bulan. Ada juga yang belum memiliki perlindungan kerja atau jaminan sosial yang memadai. Pelaku usaha kecil terkadang menghadapi kesulitan untuk mengembangkan usahanya karena keterbatasan modal, teknologi, dan tempat untuk memasarkan produk.",
      "Namun, bukan berarti semua pekerja informal memiliki kehidupan yang sulit atau penghasilan yang rendah. Ada juga pedagang dan pemilik usaha kecil yang mampu memperoleh penghasilan dengan baik. Kondisi setiap pekerja tentu berbeda-beda. Hal yang perlu diperhatikan adalah bagaimana mereka bisa mendapatkan kesempatan untuk mengembangkan pekerjaan dan memperoleh perlindungan yang layak."
    ],
    emas2045:
      "Untuk mencapai Indonesia Emas 2045, Indonesia membutuhkan masyarakat yang produktif dan memiliki kehidupan yang sejahtera. Salah satu hal yang perlu diperhatikan adalah kesempatan kerja yang layak bagi seluruh masyarakat. Pekerja informal memiliki peran besar dalam menggerakkan perekonomian, sehingga mereka perlu mendapatkan akses pelatihan, dukungan modal, dan perlindungan sosial.",
    sources: [
      { name: "BPS Sulawesi Selatan – Analisis Ekonomi dan Ketenagakerjaan", url: "https://sulsel.bps.go.id/id/news/2026/02/02/129/ekonomi-sulsel-terus-pulih--kemiskinan-menyusut--ketimpangan-mereda--pasar-kerja-dinamis.html?utm_source", kind: "lembaga resmi", note: "Rilis data resmi dinamika pasar kerja dan ekonomi Sulsel." },
      { name: "BPS Sulawesi Selatan – Tabel Jumlah Pekerja Menurut Sektor", url: "https://sulsel.bps.go.id/id/statistics-table/2/MTkwMyMy/jumlah-pekerja-menurut-sektor-dan-kabupaten-kota.html?utm_source", kind: "lembaga resmi", note: "Data statistik jumlah tenaga kerja formal dan informal." },
      { name: "BPS Sulawesi Selatan – Berita Resmi Statistik TPT", url: "https://sulsel.bps.go.id/id/pressrelease/2026/02/05/948/november-2025--tingkat-pengangguran-terbuka--tpt--sulawesi-selatan-sebesar-4-45-persen.html?utm_source", kind: "lembaga resmi", note: "Laporan tingkat pengangguran terbuka dan ketenagakerjaan." }
    ],
    quiz: [
      { question: "Apa yang dimaksud dengan pekerjaan informal berdasarkan artikel?", options: ["Pekerjaan yang dilakukan secara mandiri atau tanpa ikatan kerja tetap dengan perusahaan", "Pekerjaan kantoran dengan kontrak resmi bertahun-tahun", "Pekerjaan yang hanya dilakukan oleh pegawai instansi pemerintahan", "Pekerjaan paruh waktu di luar negeri"], correct: 0, explanation: "Pekerjaan informal umumnya dilakukan secara mandiri seperti pedagang kecil, petani, atau pekerja lepas tanpa ikatan kerja tetap." },
      { question: "Berdasarkan data BPS pada November 2025, berapa persentase penduduk bekerja di sektor informal di Sulawesi Selatan?", options: ["Sekitar 41,18%", "Sekitar 58,82%", "Sekitar 10%", "Sekitar 90%"], correct: 1, explanation: "BPS mencatat sekitar 58,82% (2,77 juta orang) penduduk bekerja di sektor informal di Sulawesi Selatan." },
      { question: "Apa salah satu tantangan utama yang sering dihadapi oleh sebagian pekerja informal?", options: ["Selalu mendapatkan libur panjang setiap minggu", "Penghasilan yang tidak selalu sama setiap bulan serta minimnya jaminan sosial", "Wajib mengikuti jam kerja kantoran yang ketat", "Tidak diizinkan memiliki usaha mandiri"], correct: 1, explanation: "Pekerja informal sering kali menghadapi ketidakpastian penghasilan bulanan serta belum memiliki perlindungan kerja atau jaminan sosial yang memadai." }
    ]
  },
  {
    id: "tambang-rantau-bakula-kalimantan",
    headline: "Di Balik Gemerlap Industri Batu Bara: Kisah Warga Rantau Bakula yang Bertahun-tahun Hidup Berdampingan dengan Tambang",
    summary:
      "Aktivitas tambang batu bara bawah tanah di Rantau Bakula, Kalimantan Selatan, memicu berbagai persoalan lingkungan, kerusakan rumah, krisis air bersih, hingga aksi pengaduan warga.",
    category: "lingkungan",
    provinces: ["Kalimantan Selatan"],
    locationLabel: "Desa Rantau Bakula, Kecamatan Sungai Pinang, Kabupaten Banjar, Kalimantan Selatan",
    coords: [115.15, -3.25],
    eventDate: "2007-01-01",
    publishedAt: "2026-07-09",
    lastChecked: CURRENT_DATE,
    status: "aktif",
    verificationNote: REAL_NOTE,
    article: [
      "Di balik aktivitas pertambangan batu bara yang menjadi salah satu bagian dari kegiatan ekonomi Indonesia, ada cerita masyarakat yang tinggal tidak jauh dari kawasan tambang. Cerita itu datang dari Desa Rantau Bakula, sebuah desa di Kabupaten Banjar, Kalimantan Selatan. Selama bertahun-tahun, sebagian warga di sana mengeluhkan perubahan kondisi lingkungan dan kehidupan mereka sejak hadirnya aktivitas pertambangan batu bara milik PT Merge Mining Industry (MMI).",
      "Perusahaan tersebut mulai masuk ke wilayah Rantau Bakula sekitar 2007 menurut laporan WALHI dan Katadata. Perusahaan ini menggunakan metode pertambangan bawah tanah, yaitu mengambil batu bara melalui terowongan di bawah permukaan tanah. Metode tersebut memang berbeda dari tambang terbuka yang menggali permukaan bumi secara langsung. Namun, keberadaan aktivitas tambang yang berdekatan dengan permukiman tetap menimbulkan kekhawatiran bagi warga.",
      "Seiring berjalannya waktu, warga mulai menyampaikan berbagai keluhan. Debu batu bara, suara mesin yang terdengar hingga malam hari, serta getaran dari aktivitas pertambangan menjadi bagian dari persoalan yang mereka hadapi. Beberapa warga juga melaporkan rumah yang mengalami keretakan, bahkan ada yang ambruk. Selain itu, warga mengeluhkan berkurangnya ketersediaan air bersih dan menurunnya hasil perkebunan yang selama ini menjadi sumber penghasilan mereka.",
      "Persoalan lain muncul dari fasilitas pencucian batu bara atau washing plant yang berada di dekat permukiman. Fasilitas ini digunakan untuk membersihkan batu bara sebelum diproses lebih lanjut. Pada 2024, tanggul penampungan limbahnya dilaporkan mengalami kebocoran. Kejadian serupa kembali dilaporkan pada awal Juni 2026. Peristiwa tersebut membuat persoalan hubungan antara aktivitas tambang dan kehidupan warga kembali menjadi perhatian.",
      "Bagi warga, persoalan ini bukan hanya tentang debu atau suara mesin yang mengganggu. Ketersediaan air bersih, kondisi rumah, kesehatan keluarga, dan keberlangsungan mata pencaharian juga ikut menjadi perhatian. Dalam laporan Katadata pada Juli 2026, perwakilan warga menyampaikan bahwa sebagian keluarga bahkan harus membeli air bersih untuk memenuhi kebutuhan sehari-hari. Sementara itu, WALHI bersama warga juga menyoroti berbagai persoalan lingkungan dan sosial yang menurut mereka belum mendapatkan penyelesaian memadai.",
      "Upaya menyampaikan keluhan sebenarnya sudah dilakukan beberapa kali. Pada Februari 2025, warga mengikuti rapat dengar pendapat dengan DPRD Kalimantan Selatan untuk membahas persoalan pertambangan tersebut. Kemudian, pada 9 Juli 2026, warga bersama WALHI mendatangi sejumlah lembaga negara di Jakarta untuk menyampaikan pengaduan. Perjuangan mereka berlanjut pada 16 September 2026 melalui aksi damai di depan Kantor Bupati Banjar. Pemerintah Kabupaten Banjar menerima aspirasi tersebut dan menyatakan akan menindaklanjutinya melalui koordinasi dengan berbagai pihak serta merencanakan pembentukan tim terpadu."
    ],
    emas2045:
      "Indonesia Emas 2045 bukan hanya tentang menjadi negara dengan ekonomi yang besar, tetapi juga tentang menciptakan kehidupan yang lebih baik bagi masyarakatnya. Pembangunan industri memang dapat membuka lapangan pekerjaan, meningkatkan kegiatan ekonomi, dan membantu memenuhi kebutuhan energi. Namun, manfaat tersebut perlu berjalan bersama perlindungan lingkungan dan hak masyarakat yang tinggal di sekitarnya.",
    sources: [
      { name: "Katadata – Cerita dari Rantau Bakula", url: "https://katadata.co.id/ekonomi-hijau/investasi-hijau/6a5a1dc303201/cerita-dari-rantau-bakula-hidup-di-atas-tambang-bawah-tanah?utm_source", kind: "media", note: "Liputan mendalam mengenai kehidupan warga di atas tambang bawah tanah." },
      { name: "WALHI – Warga Rantau Bakula Datangi Jakarta Menuntut Keadilan Lingkungan", url: "https://www.walhi.or.id/18-tahun-bertahan-di-tengah-tambang-pt-mmi-warga-rantau-bakula-datangi-jakarta-menuntut-keadilan-lingkungan?utm_source", kind: "lembaga riset", note: "Catatan pendampingan WALHI dan tuntutan warga." },
      { name: "Mongabay Indonesia – Nasib Warga Rantau Bakula Terdampak Tambang Batubara", url: "https://mongabay.co.id/2025/03/13/nasib-warga-rantau-bakula-terdampak-tambang-batubara/?utm_source", kind: "media", note: "Laporan investigasi dampak lingkungan tambang batubara." },
      { name: "Pemkab Banjar – Pemkab Banjar Terima Aspirasi Warga Rantau Bakula", url: "https://rsb.banjarkab.go.id/pemkab-banjar-terima-aspirasi-warga-rantau-bakula-tuntutan-segera-ditindaklanjuti/?utm_source", kind: "lembaga resmi", note: "Informasi tindak lanjut dan penerimaan aspirasi oleh Pemkab Banjar." }
    ],
    quiz: [
      { question: "Metode apa yang digunakan oleh PT MMI dalam menambang batu bara di Rantau Bakula?", options: ["Tambang terbuka di permukaan", "Pertambangan bawah tanah menggunakan terowongan", "Pengeboran minyak lepas pantai", "Penambangan manual tanpa alat"], correct: 1, explanation: "Perusahaan menggunakan metode pertambangan bawah tanah melalui terowongan di bawah permukaan tanah." },
      { question: "Apa salah satu keluhan utama yang dirasakan oleh warga akibat aktivitas tambang tersebut?", options: ["Melimpahnya pasokan air bersih gratis", "Kerusakan rumah, debu, dan berkurangnya ketersediaan air bersih", "Penurunan suhu udara secara drastis", "Peningkatan hasil panen perkebunan secara signifikan"], correct: 1, explanation: "Warga mengeluhkan debu, suara bising, rumah retak/ambruk, serta krisis air bersih." },
      { question: "Bagaimana respons awal Pemerintah Kabupaten Banjar terhadap aksi damai warga pada 16 September 2026?", options: ["Menolak menemui warga secara mutlak", "Menerima aspirasi tersebut dan merencanakan penindakan serta tim terpadu", "Menutup seluruh kegiatan warga desa", "Memindahkan seluruh warga ke provinsi lain"], correct: 1, explanation: "Pemerintah Kabupaten Banjar menerima aspirasi warga dan menyatakan akan menindaklanjutinya melalui koordinasi serta pembentukan tim terpadu." }
    ]
  },
 {
    id: "karhutla-kalimantan-2026",
    headline: "Ketika Kalimantan Diselimuti Asap: Karhutla yang Mengancam Hutan dan Kehidupan dari Barat hingga Utara",
    summary:
      "Kebakaran hutan dan lahan melanda berbagai wilayah di Kalimantan sepanjang tahun 2026, memicu kabut asap, ancaman ekosistem gambut, serta penegakan sanksi bagi sejumlah perusahaan.",
    category: "bencana",
    provinces: ["Kalimantan Barat", "Kalimantan Tengah", "Kalimantan Selatan", "Kalimantan Timur", "Kalimantan Utara"],
    locationLabel: "Seluruh wilayah provinsi di Pulau Kalimantan",
    coords: [114.5, -1.5],
    eventDate: "2026-08-09",
    publishedAt: "2026-10-22",
    lastChecked: CURRENT_DATE,
    status: "aktif",
    verificationNote: REAL_NOTE,
    images: [
      {
        url: "/images/issues/karhutla-1.png",
        caption: "Kondisi lahan yang terdampak kebakaran hutan dan lahan di Kalimantan. (Sumber: insidepontianak.com)"
      },
      {
        url: "/images/issues/karhutla-2.png",
        caption: "Asap di tengah hutan hijau Kalimantan akibat karhutla. (Sumber: kaltim.suara.com)"
      }
    ],
    article: [
      "Bayangkan sebuah hutan yang selama bertahun-tahun menjadi rumah bagi berbagai satwa liar, tempat tumbuhnya pepohonan besar, sekaligus sumber kehidupan bagi masyarakat di sekitarnya. Udara yang sebelumnya terasa segar perlahan bercampur dengan asap. Pepohonan yang berdiri kokoh mulai berubah menjadi hamparan lahan yang menghitam. Di beberapa tempat, warga harus menghadapi kabut asap yang mengganggu aktivitas sehari-hari.",
      "Pemandangan seperti itulah yang menjadi salah satu kekhawatiran di Kalimantan akibat kebakaran hutan dan lahan atau yang lebih dikenal dengan sebutan karhutla.",
      "Kalimantan merupakan salah satu wilayah Indonesia yang memiliki kawasan hutan dan lahan gambut cukup luas. Namun, ketika musim kering datang dan kebakaran mulai terjadi, kawasan tersebut menghadapi ancaman yang tidak sederhana. Api bukan hanya membakar tumbuhan di permukaan tanah, tetapi dalam kondisi tertentu juga dapat menjalar ke lapisan bawah tanah, terutama pada kawasan gambut.",
      "Pada tahun 2026, persoalan karhutla kembali menjadi perhatian pemerintah. Kebakaran tercatat di sejumlah wilayah Kalimantan, termasuk Kalimantan Barat, Kalimantan Tengah, dan Kalimantan Selatan yang masuk dalam wilayah prioritas penanganan BNPB. Sementara itu, Kalimantan Timur dan Kalimantan Utara juga tercatat dalam data penegakan hukum terhadap areal perusahaan yang mengalami kebakaran.",
      "## Api yang Meluas dari Berbagai Wilayah",
      "Berdasarkan pembaruan BNPB pada 22 Oktober 2026, luas lahan yang masih dalam penanganan akibat karhutla di Pulau Kalimantan mencapai sekitar 18.973 hektare. Angka tersebut terdiri atas Kalimantan Tengah sekitar 16.097 hektare, Kalimantan Selatan sekitar 1.506 hektare, dan Kalimantan Barat sekitar 1.370 hektare. Perlu diingat, angka ini menunjukkan luas lahan yang masih ditangani pada tanggal tersebut, bukan keseluruhan luas kebakaran sepanjang tahun.",
      "Sementara itu, pada 14 November 2026, Kementerian Kehutanan menyampaikan bahwa pemantauan satelit mendeteksi satu titik panas dengan tingkat kepercayaan tinggi di Kalimantan Selatan. Kalimantan Barat dan Kalimantan Tengah tidak mencatat titik panas dengan tingkat kepercayaan tinggi pada pemantauan tersebut. Meski begitu, laporan petugas di lapangan masih mencatat kegiatan pemadaman di Desa Jabiren, Kabupaten Pulang Pisau, Kalimantan Tengah. Ini menunjukkan bahwa angka titik panas dari satelit tidak selalu menggambarkan seluruh kondisi kebakaran di lapangan.",
      "Lalu, bagaimana dengan tiga provinsi lainnya? Kalimantan Timur dan Kalimantan Utara juga masuk dalam catatan penegakan hukum Kementerian Kehutanan terhadap perusahaan yang arealnya mengalami kebakaran. Dalam laporan resmi 19 Oktober 2026, Kementerian Kehutanan menyebut terdapat tiga perusahaan di Kalimantan Timur dan satu perusahaan di Kalimantan Utara yang termasuk dalam kelompok 32 perusahaan yang dikenai sanksi administratif. Kalimantan Barat tercatat memiliki sembilan perusahaan, Kalimantan Selatan lima perusahaan, dan Kalimantan Tengah tujuh perusahaan.",
      "Hal ini memperlihatkan bahwa persoalan karhutla di Kalimantan tidak hanya berkaitan dengan satu daerah. Meski begitu, jumlah perusahaan yang dikenai sanksi tidak boleh dianggap sebagai ukuran luas kebakaran atau bukti bahwa semua kebakaran di provinsi tersebut berasal dari perusahaan.",
      "## Mengapa Kebakaran Hutan Bisa Terjadi?",
      "Untuk memahami karhutla, kita perlu melihat bahwa kebakaran tidak muncul begitu saja. Ada beberapa kondisi yang dapat membuat suatu wilayah lebih mudah terbakar.",
      "Salah satunya adalah cuaca kering. Ketika hujan jarang turun dalam waktu cukup lama, tumbuhan, daun kering, dan permukaan tanah kehilangan banyak kelembapan. Kondisi tersebut membuat bahan-bahan alami di hutan lebih mudah terbakar ketika terkena sumber api.",
      "Selain faktor cuaca, aktivitas manusia juga dapat menjadi pemicu. Penggunaan api untuk membuka lahan, pembakaran sampah yang tidak diawasi, atau kelalaian saat berada di kawasan hutan dapat memicu kebakaran. Namun, penyebab setiap kejadian harus diperiksa berdasarkan bukti di lapangan. Kita tidak bisa langsung menyimpulkan bahwa seluruh kebakaran terjadi karena satu penyebab yang sama.",
      "Ada pula persoalan yang lebih rumit, yaitu kondisi lahan gambut. Gambut terbentuk dari tumpukan sisa tumbuhan yang mengalami proses pembusukan secara tidak sempurna selama waktu yang sangat panjang. Karena menyimpan banyak bahan organik, gambut memiliki kemampuan menyimpan air dalam jumlah besar. Ketika kondisinya tetap basah, gambut menjadi lebih sulit terbakar.",
      "Namun, ketika lahan gambut dikeringkan, misalnya melalui saluran drainase yang membuat air keluar dari kawasan tersebut, lapisan gambut dapat kehilangan kelembapannya. Dalam keadaan kering, gambut menjadi jauh lebih mudah terbakar. Bahkan, api dapat menjalar di bawah permukaan tanah dan sulit ditemukan hanya dengan melihat kondisi dari atas.",
      "Hal inilah yang membuat pemadaman kebakaran di lahan gambut membutuhkan perhatian khusus. Api yang terlihat sudah padam di permukaan belum tentu benar-benar hilang dari bagian bawah tanah. Penjelasan mengenai kerentanan gambut ini juga menjadi salah satu dasar pemerintah dalam menyusun aturan perlindungan ekosistem gambut.",
      "## Bukan Hanya Pepohonan yang Hilang",
      "Dampak karhutla tidak berhenti ketika api berhasil dipadamkan. Justru setelah kebakaran terjadi, berbagai persoalan baru bisa muncul dan memengaruhi kehidupan manusia maupun lingkungan.",
      "Salah satu dampak yang paling mudah dirasakan adalah asap. Partikel dari kebakaran dapat menurunkan kualitas udara dan mengganggu kesehatan, terutama bagi anak-anak, lansia, serta orang yang memiliki gangguan pernapasan. Ketika asap menyebar ke permukiman, kegiatan sekolah, pekerjaan, dan aktivitas masyarakat juga dapat terganggu.",
      "Di sisi lain, kebakaran dapat merusak habitat satwa liar. Kalimantan menjadi tempat hidup berbagai satwa, seperti orangutan Kalimantan, bekantan, dan beruang madu. Ketika hutan terbakar, tempat tinggal dan sumber makanan mereka dapat berkurang. Satwa yang kehilangan habitat juga berisiko berpindah ke kawasan lain, termasuk wilayah yang berdekatan dengan permukiman manusia.",
      "Dampaknya juga terasa pada tanah dan air. Hilangnya tumbuhan yang selama ini menutupi permukaan tanah dapat meningkatkan risiko erosi. Sisa kebakaran dan material tanah juga berpotensi memengaruhi kualitas air di kawasan sekitarnya.",
      "Bagi masyarakat yang menggantungkan hidup pada hasil hutan, pertanian, perkebunan, dan sumber daya alam lainnya, kerusakan tersebut bisa memengaruhi penghasilan mereka. Dengan kata lain, karhutla bukan sekadar persoalan pohon yang terbakar, melainkan persoalan yang bisa menyentuh banyak bagian kehidupan.",
      "## Apa yang Sudah Dilakukan Pemerintah?",
      "Karhutla bukan persoalan yang hanya ditangani dengan mengirim petugas untuk memadamkan api. Pemerintah memiliki sejumlah kebijakan dan pendekatan yang mencakup pencegahan, pemantauan, pemadaman, hingga pemulihan kawasan yang rusak. Salah satu dasar hukumnya adalah Peraturan Pemerintah Nomor 71 Tahun 2014 tentang Perlindungan dan Pengelolaan Ekosistem Gambut, yang kemudian diubah melalui PP Nomor 57 Tahun 2016.",
      "Aturan ini menegaskan bahwa gambut merupakan ekosistem yang perlu dilindungi. Pemerintah membagi fungsi ekosistem gambut menjadi kawasan lindung dan kawasan budidaya. Tujuannya agar pemanfaatan lahan tetap memperhatikan kemampuan lingkungan dan tidak merusak fungsi alami gambut.",
      "## Penegakan Hukum terhadap Perusahaan",
      "Selain pencegahan dan pemadaman, pemerintah juga melakukan pengawasan terhadap perusahaan yang memiliki izin pengelolaan kawasan hutan. Dalam siaran pers 19 Oktober 2026, Direktorat Jenderal Penegakan Hukum Kehutanan menyampaikan bahwa 32 perusahaan telah dikenai sanksi administratif terkait areal yang mengalami kebakaran, dengan total luas areal terbakar yang dikaitkan dengan kelompok perusahaan tersebut mencapai 12.926,74 hektare.",
      "Sanksi yang diberikan meliputi pembekuan izin, paksaan pemulihan ekosistem, dan pencabutan izin pada sejumlah subjek hukum. Selain itu, pemerintah menyampaikan bahwa proses pidana masih berjalan terhadap 120 subjek hukum, baik perorangan maupun korporasi. Proses tersebut bertujuan mengungkap pihak yang bertanggung jawab atas dugaan tindak pidana karhutla.",
      "## Upaya Pemadaman yang Terus Berjalan",
      "Di lapangan, pemerintah juga mengerahkan berbagai pihak untuk menangani kebakaran. BNPB melaporkan bahwa pada 22 Oktober 2026, penanganan karhutla di Kalimantan melibatkan 38.772 personel gabungan dari BPBD, TNI, Polri, Satpol PP, Manggala Agni, relawan, dinas lingkungan hidup dan kehutanan, serta pihak perusahaan.",
      "Selain personel darat, terdapat 35 helikopter yang digunakan untuk mendukung operasi. Sebanyak 22 helikopter digunakan untuk water bombing, yaitu menjatuhkan air dari udara ke lokasi kebakaran, sedangkan 13 lainnya mendukung patroli udara dan operasi modifikasi cuaca."
    ],
    emas2045:
      "Indonesia emas 2045 sering digambarkan sebagai masa ketika Indonesia diharapkan menjadi negara maju dengan kualitas sumber daya manusia, ekonomi, dan pembangunan yang semakin baik. Namun, cita-cita tersebut tidak akan berjalan dengan baik jika lingkungan yang menjadi tempat hidup masyarakat justru terus mengalami kerusakan. Kalimantan memiliki peran penting dalam menjaga kekayaan alam Indonesia. Hutan, lahan gambut, sungai, dan berbagai ekosistem di dalamnya menjadi bagian dari kehidupan manusia serta makhluk hidup lainnya. Ketika karhutla terus terjadi, dampaknya dapat memengaruhi kesehatan masyarakat, keberlangsungan mata pencaharian, keanekaragaman hayati, dan kualitas lingkungan untuk generasi berikutnya. Karena itu, pencegahan kebakaran perlu menjadi bagian dari pembangunan jangka panjang. Pengawasan terhadap perusahaan, perlindungan lahan gambut, pemulihan kawasan yang rusak, dan keterlibatan masyarakat perlu dilakukan secara konsisten. Pertumbuhan ekonomi juga perlu berjalan bersama perlindungan alam, bukan justru mengorbankannya. Pada akhirnya, Indonesia yang maju bukan hanya tentang gedung-gedung tinggi, jalan yang semakin panjang, atau industri yang semakin berkembang. Indonesia yang maju juga harus mampu menjaga hutan dan kekayaan alamnya. Sebab, apa gunanya membicarakan masa depan yang gemilang jika lingkungan yang akan diwariskan kepada generasi berikutnya justru semakin kehilangan keseimbangannya?",
    sources: [
      { name: "BNPB – Dukungan Udara untuk Karhutla", url: "https://ppid.bnpb.go.id/berita/tak-hanya-di-6-provinsi-prioritas-bnpb-kerahkan-dukungan-udara-untuk-karhutla-jawa-timur-q56i?utm_source", kind: "lembaga resmi", note: "Laporan data penanganan dan luas lahan karhutla BNPB." },
      { name: "Kementerian Kehutanan – Hotspot Nasional Turun", url: "https://www.kehutanan.go.id/pers/hotspot-nasional-turun-jadi-25-titik-negara-beri-penghormatan-bagi-pahlawan-karhutla?utm_source", kind: "lembaga resmi", note: "Pemantauan titik panas dan kondisi pemadaman di lapangan." },
      { name: "Ditjen Gakkum Kehutanan – Sanksi Administratif Perusahaan Karhutla", url: "https://gakkum.kehutanan.go.id/siaran-pers/detail/kementerian-kehutanan-kenakan-sanksi-administratif-terhadap-32-perusahaan-terkait-karhutla-proses-pidana-berjalan-terhadap-120-subjek-hukum?utm_source", kind: "lembaga resmi", note: "Informasi sanksi administratif bagi korporasi dan proses hukum." },
      { name: "BNPB – Pengembangan Sistem Pelacakan Karhutla", url: "https://bnpb.go.id/berita/bnpb-kembangkan-sistem-pelacakan-karhutla-petakan-titik-kebakaran-hingga-pemegang-izin-lahan?utm_source", kind: "lembaga resmi", note: "Penerapan sistem pelacakan berbasis pemetaan izin lahan." }
    ],
    quiz: [
      { question: "Berdasarkan data pembaruan BNPB per 22 Oktober 2026, provinsi manakah di Kalimantan yang tercatat memiliki luas lahan dalam penanganan karhutla terbesar?", options: ["Kalimantan Selatan", "Kalimantan Barat", "Kalimantan Tengah", "Kalimantan Utara"], correct: 2, explanation: "Kalimantan Tengah tercatat memiliki luas lahan dalam penanganan terbesar yaitu sekitar 16.097 hektare." },
      { question: "Mengapa lahan gambut yang kering sangat berbahaya ketika terjadi kebakaran?", options: ["Karena apinya mudah padam sendiri", "Karena api dapat menjalar di bawah permukaan tanah dan sulit dipadamkan", "Karena gambut tidak bisa terbakar sama sekali", "Karena hanya menghasilkan air bersih"], correct: 1, explanation: "Gambut kering dapat membuat api menjalar di bawah permukaan tanah sehingga sulit dideteksi dan dipadamkan." },
      { question: "Apa bentuk tindakan tegas yang diambil pemerintah terhadap perusahaan yang arealnya terbukti mengalami kebakaran hutan?", options: ["Memberikan bonus tambahan", "Mengenakan sanksi administratif (seperti pembekuan/pencabutan izin) serta memproses hukum", "Menjadikan perusahaan sebagai cagar alam", "Meniadakan seluruh pengawasan lingkungan"], correct: 1, explanation: "Pemerintah mengenakan sanksi administratif serta menjalankan proses hukum terhadap subjek hukum terkait." }
    ]
 },
 {
    id: "karhutla-sumsel-2026",
    headline: "Kebakaran Hutan dan Lahan Sumatra Selatan: Ketika Asap Mengganggu Kehidupan Masyarakat",
    summary:
      "Musim kemarau panjang memicu karhutla di berbagai kabupaten di Sumatra Selatan, mengancam lahan gambut, kesehatan warga, dan perekonomian lokal.",
    category: "bencana",
    provinces: ["Sumatera Selatan"],
    locationLabel: "Kabupaten OKI, Banyuasin, Musi Banyuasin, Muara Enim, dan Ogan Ilir, Sumatra Selatan",
    coords: [104.75, -3.3],
    eventDate: "2026-07-01",
    publishedAt: "2026-11-16",
    lastChecked: CURRENT_DATE,
    status: "aktif",
    verificationNote: REAL_NOTE,
    article: [
      "Kebakaran hutan dan lahan atau sering disebut karhutla merupakan salah satu bencana lingkungan yang berulang di Indonesia. Pada tahun 2026, Sumatra Selatan kembali menghadapi kebakaran yang melanda sejumlah wilayah, terutama Kabupaten Ogan Komering Ilir (OKI), Banyuasin, Musi Banyuasin, Muara Enim, dan Ogan Ilir. Kebakaran mulai muncul sejak Juli 2026 dan semakin meluas ketika musim kemarau berlangsung.",
      "Sebagian kebakaran terjadi di kawasan lahan gambut. Gambut merupakan lapisan tanah yang terbentuk dari sisa-sisa tumbuhan selama ribuan tahun dan menyimpan banyak karbon. Ketika kondisinya kering, gambut menjadi lebih mudah terbakar. Api bahkan dapat menjalar di bawah permukaan tanah sehingga sulit ditemukan dan dipadamkan. Kondisi musim kemarau yang panjang turut meningkatkan risiko terjadinya kebakaran.",
      "Dampaknya tidak hanya dirasakan oleh lingkungan, tetapi juga kehidupan masyarakat. Asap kebakaran menyebabkan kualitas udara memburuk dan meningkatkan risiko gangguan pernapasan. Aktivitas pendidikan dan transportasi juga terganggu. Selain itu, masyarakat yang bekerja sebagai petani, pekebun karet, dan nelayan mengalami kesulitan ekonomi akibat menurunnya hasil perkebunan, pertanian, dan perikanan.",
      "Pemerintah bersama Manggala Agni, BPBD, TNI, Polri, dan masyarakat melakukan berbagai upaya penanganan, seperti pemadaman dari darat, patroli, pemantauan titik panas, serta pembasahan lahan gambut. Pada 15–16 November 2026, Manggala Agni menyatakan kebakaran yang ditangani di Sumatra Selatan telah berhasil dipadamkan setelah hujan turun di sejumlah wilayah. Meskipun demikian, patroli tetap dilakukan untuk mencegah munculnya kembali titik api."
    ],
    emas2045:
      "Isu karhutla berkaitan erat dengan cita-cita Indonesia Emas 2045, terutama dalam mewujudkan masyarakat yang sehat dan lingkungan yang berkelanjutan. Kebakaran hutan dapat mengganggu kesehatan generasi muda, menghambat aktivitas pendidikan, merusak ekosistem, serta menurunkan kesejahteraan masyarakat. Oleh karena itu, menjaga hutan bukan hanya tentang melestarikan alam, tetapi juga melindungi kualitas hidup generasi mendatang.",
    sources: [
      { name: "Kementerian Kehutanan – Hotspot Nasional dan Sumsel", url: "https://www.kehutanan.go.id/news/hotspot-nasional-tetap-68-titik-sumsel-kembali-terdeteksi-6-hotspot?utm_source=", kind: "lembaga resmi", note: "Laporan resmi titik panas dan pemantauan karhutla di Sumatra Selatan." }
    ],
    quiz: [
      { question: "Kabupaten mana saja di Sumatra Selatan yang menjadi lokasi utama terdampak karhutla pada tahun 2026?", options: ["OKI, Banyuasin, Musi Banyuasin, Muara Enim, dan Ogan Ilir", "Hanya Kota Palembang saja", "Kabupaten Mentawai dan Nias", "Seluruh wilayah pesisir barat Sumatra"], correct: 0, explanation: "Karhutla melanda wilayah Kabupaten OKI, Banyuasin, Musi Banyuasin, Muara Enim, dan Ogan Ilir." },
      { question: "Apa faktor utama yang membuat lahan gambut di Sumsel sangat rawan terbakar saat kemarau?", options: ["Tingginya curah hujan harian", "Kondisi gambut yang kering dan menyimpan karbon sehingga api dapat menjalar di bawah tanah", "Adanya salju abadi di dataran rendah", "Kurangnya aktivitas angin di wilayah tersebut"], correct: 1, explanation: "Gambut kering sangat mudah terbakar dan apinya dapat menjalar tersembunyi di bawah permukaan tanah." },
      { question: "Kapan Manggala Agni menyatakan kebakaran yang ditangani di Sumsel berhasil dipadamkan berkat bantuan hujan?", options: ["15–16 November 2026", "1 Januari 2025", "17 Agustus 2024", "31 Desember 2026"], correct: 0, explanation: "Pemadaman berhasil didukung setelah turunnya hujan pada 15–16 November 2026." }
    ]
  },
  {
    id: "aset-dprd-sumbar-2026",
    headline: "DPRD Sumatra Barat Temukan 22 Aset Daerah Bermasalah Senilai Rp79 Miliar: Pentingnya Pengelolaan Kekayaan Publik",
    summary:
      "Pansus DPRD Sumatra Barat menemukan 22 aset daerah senilai Rp79,02 miliar yang tidak termanfaatkan atau bermasalah, mendorong perlunya perbaikan tata kelola kekayaan publik.",
    category: "kebijakan",
    provinces: ["Sumatera Barat"],
    locationLabel: "Provinsi Sumatera Barat",
    coords: [100.36, -0.95],
    eventDate: "2026-11-06",
    publishedAt: "2026-11-06",
    lastChecked: CURRENT_DATE,
    status: "aktif",
    verificationNote: REAL_NOTE,
    article: [
      "Pengelolaan aset daerah merupakan salah satu bagian penting dalam penyelenggaraan pemerintahan. Aset berupa tanah dan bangunan milik pemerintah seharusnya dijaga serta dimanfaatkan secara optimal agar dapat memberikan manfaat bagi masyarakat. Namun, pengelolaan aset Pemerintah Provinsi Sumatera Barat menjadi sorotan setelah DPRD Sumatera Barat menemukan 22 aset daerah yang tidak termanfaatkan secara optimal maupun mengalami berbagai permasalahan. Total nilai aset tersebut mencapai Rp79,02 miliar.",
      "Temuan tersebut disampaikan oleh Panitia Khusus (Pansus) Pengelolaan Aset DPRD Sumatera Barat dalam Rapat Paripurna pada 6 November 2026. Dari total nilai tersebut, sebesar Rp54,52 miliar merupakan aset yang tidak termanfaatkan atau idle, sedangkan Rp24,50 miliar lainnya termasuk aset bermasalah. Permasalahan yang ditemukan meliputi aset yang dikuasai pihak lain, dokumen kepemilikan yang belum jelas, bangunan rusak berat, hingga pembangunan yang belum diselesaikan.",
      "Beberapa aset yang menjadi perhatian antara lain tanah bekas Penghubung Wilayah I di Bukittinggi, kolam air tawar di Harau, tanah bekas Pelatihan Kesehatan di Lubuk Alung, serta gedung bangsal penyakit dalam RSUD Prof. Dr. H. Muhammad Yamin. Selain itu, terdapat persoalan pada rumah dinas kehutanan di Bukittinggi dan aset bekas Dinas Pertanian di Jalan Raden Saleh, Padang, yang masih menghadapi kendala administrasi dan penguasaan lahan.",
      "Permasalahan ini dapat berdampak pada pemanfaatan kekayaan daerah dan hilangnya peluang pemerintah untuk memperoleh Pendapatan Asli Daerah (PAD). Aset yang dibiarkan tidak produktif juga berpotensi kehilangan nilai manfaatnya. Padahal, aset tersebut dapat dimanfaatkan untuk mendukung pelayanan publik, pembangunan fasilitas masyarakat, maupun kegiatan ekonomi daerah apabila dikelola dengan baik.",
      "Sebagai tindak lanjut, DPRD Sumatera Barat merekomendasikan agar pemerintah provinsi membentuk tim terpadu untuk menyelesaikan persoalan aset tersebut di bawah koordinasi Sekretaris Daerah. Pemerintah juga didorong membentuk unit khusus pengelolaan aset serta menyampaikan laporan perkembangan penyelesaiannya kepada DPRD setiap empat bulan. Rekomendasi tersebut ditetapkan melalui Keputusan DPRD Sumatera Barat Nomor 20/SB/2026."
    ],
    emas2045:
      "Permasalahan pengelolaan aset daerah ini berkaitan dengan cita-cita Indonesia Emas 2045, terutama dalam mewujudkan tata kelola pemerintahan yang transparan, akuntabel, dan efektif. Dalam Rencana Pembangunan Jangka Panjang Nasional (RPJPN) 2025–2045, transformasi tata kelola menjadi salah satu misi pembangunan Indonesia. Penguatan kapasitas pemerintah daerah dalam pengelolaan aset juga termasuk arah kebijakan yang tercantum di dalamnya.",
    sources: [
      { name: "Padang Media – Pansus Pengelolaan Aset DPRD Sumbar Temukan 22 Aset Bermasalah", url: "https://infopublik.id/kategori/bencana/995562/gubernur-sumbar-tinjau-banjir-dan-longsor-di-tanah-datar-minta-penanganan-jangka-panjang?utm_source=", kind: "media", note: "Liputan rapat paripurna DPRD Sumbar terkait temuan 22 aset bermasalah senilai Rp79 miliar." }
    ],
    quiz: [
      { question: "Berapa total nilai dari 22 aset daerah yang ditemukan bermasalah atau tidak termanfaatkan oleh DPRD Sumatra Barat?", options: ["Sekitar Rp79,02 miliar", "Rp10 juta", "Rp500 triliun", "Tidak bernilai sama sekali"], correct: 0, explanation: "Total nilai dari 22 aset tersebut mencapai Rp79,02 miliar (terdiri dari aset idle dan aset bermasalah)." },
      { question: "Kapan Pansus Pengelolaan Aset DPRD Sumatra Barat menyampaikan temuan tersebut dalam Rapat Paripurna?", options: ["6 November 2026", "17 Agustus 1945", "1 Januari 2020", "31 Desember 2030"], correct: 0, explanation: "Temuan disampaikan dalam Rapat Paripurna pada 6 November 2026." },
      { question: "Apa rekomendasi utama DPRD Sumbar kepada pemerintah provinsi untuk menyelesaikan masalah ini?", options: ["Menjual seluruh aset ke pihak swasta asing", "Mem bentuk tim terpadu di bawah koordinasi Sekda dan unit khusus pengelolaan aset", "Membiarkan aset terbengkalai selamanya", "Membubarkan instansi pemerintahan daerah"], correct: 1, explanation: "DPRD merekomendasikan pembentukan tim terpadu di bawah koordinasi Sekda serta unit khusus pengelolaan aset." }
    ],
  },
];

export function getIssue(id: string) {
  return ISSUES.find((i) => i.id === id);
}
