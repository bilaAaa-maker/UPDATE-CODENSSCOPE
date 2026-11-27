import type { Issue } from "./types";

/**
 * Konten demonstrasi NUSASCOPE.
 * Semua isu adalah peristiwa yang sudah lewat (status "arsip") dan dipakai sebagai bahan
 * belajar literasi berita, bukan laporan berita terkini. Angka sengaja dibulatkan atau
 * ditulis secara umum bila data resmi berbeda antarsumber.
 */
const PREPARED = "2026-10-20";
const PREP_NOTE =
  "Konten disusun untuk demonstrasi. Fakta utama mengacu pada sumber di bawah; tautan sudah dicek bisa dibuka pada tanggal pengecekan, tetapi perkembangan setelah peristiwa belum ditelusuri ulang.";

export const ISSUES: Issue[] = [
  {
    id: "gempa-cianjur-2022",
    headline: "Gempa Cianjur 2022: Ketika Gempa Dangkal Mengguncang Permukiman Padat",
    summary:
      "Gempa bermagnitudo 5,6 di Cianjur, Jawa Barat, menimbulkan kerusakan besar meski kekuatannya tergolong sedang. Kenapa bisa begitu?",
    category: "bencana",
    provinces: ["Jawa Barat"],
    locationLabel: "Kabupaten Cianjur, Jawa Barat",
    coords: [107.1, -6.85],
    eventDate: "2022-11-21",
    publishedAt: "2022-11-21",
    lastChecked: PREPARED,
    status: "arsip",
    verificationNote: PREP_NOTE,
    article: [
      "Kamu tahu nggak sih, gempa yang kekuatannya \"cuma\" sedang ternyata bisa menimbulkan kerusakan yang sangat besar? Itulah yang terjadi pada Senin siang, 21 November 2022, ketika gempa bermagnitudo 5,6 menurut BMKG mengguncang Kabupaten Cianjur, Jawa Barat. Dalam hitungan detik, rumah, sekolah, dan bangunan lain di sejumlah kecamatan runtuh atau rusak parah.",
      "Kuncinya ada pada kedalaman dan lokasi. Pusat gempa berada sangat dangkal, sekitar sepuluh kilometer di bawah permukaan, dan dekat dengan permukiman. Gempa dangkal seperti ini membuat guncangan di permukaan terasa jauh lebih kuat dibandingkan gempa dalam dengan magnitudo serupa. Setelah meneliti kejadian ini, BMKG mengidentifikasi sumbernya sebagai sesar aktif yang sebelumnya belum banyak dikenal dan kemudian disebut Sesar Cugenang.",
      "Dampaknya terasa luas. Ratusan orang meninggal dunia, banyak di antaranya anak-anak yang saat itu masih berada di sekolah atau di rumah. Puluhan ribu rumah dilaporkan rusak, dan banyak warga harus tinggal di tenda pengungsian selama berminggu-minggu. Salah satu penyebab tingginya korban adalah banyaknya bangunan yang tidak dirancang tahan gempa, misalnya dinding bata tanpa tulangan besi yang memadai.",
      "## Setelah guncangan berhenti",
      "Pemerintah pusat dan daerah, relawan, serta organisasi kemanusiaan bergerak melakukan evakuasi dan menyalurkan bantuan. Tahap berikutnya adalah rehabilitasi dan rekonstruksi, yaitu memperbaiki dan membangun kembali rumah serta fasilitas umum. Di sini muncul pertanyaan penting: apakah aman membangun kembali tepat di atas jalur sesar? BMKG merekomendasikan agar zona di sekitar jalur Sesar Cugenang tidak lagi dijadikan kawasan hunian, sehingga sebagian warga perlu direlokasi ke tempat yang lebih aman.",
      "Pelajaran dari Cianjur bukan hanya soal gempa, tetapi soal cara kita membangun. Indonesia berada di pertemuan beberapa lempeng tektonik, sehingga gempa tidak bisa dicegah. Yang bisa dikurangi adalah risikonya, lewat bangunan yang memenuhi standar tahan gempa, pemetaan sesar aktif, dan latihan evakuasi di sekolah.",
    ],
    emas2045:
      "Kaitannya dengan Indonesia Emas 2045 cukup langsung: pembangunan sumber daya manusia membutuhkan sekolah dan rumah yang aman. Ketika bangunan sekolah runtuh, yang hilang bukan hanya gedung, tetapi juga waktu belajar dan, yang paling menyedihkan, nyawa generasi muda. Pengurangan risiko bencana karena itu menjadi bagian dari investasi jangka panjang, bukan sekadar urusan darurat.",
    sources: [
      { name: "Wikipedia Indonesia – Gempa bumi Cianjur 2022", url: "https://id.wikipedia.org/wiki/Gempa_bumi_Cianjur_2022", kind: "ensiklopedia", note: "Ringkasan dengan rujukan ke laporan BMKG, BNPB, dan media." },
      { name: "Wikipedia – 2022 West Java earthquake", url: "https://en.wikipedia.org/wiki/2022_West_Java_earthquake", kind: "ensiklopedia" },
      { name: "BMKG (beranda resmi)", url: "https://www.bmkg.go.id", kind: "lembaga resmi", note: "Lembaga yang mencatat parameter gempa. Tautan ke beranda, bukan laporan spesifik." },
    ],
    quiz: [
      { question: "Mengapa gempa M5,6 di Cianjur bisa menimbulkan kerusakan besar?", options: ["Karena pusat gempanya sangat dangkal dan dekat permukiman", "Karena gempanya diikuti tsunami besar", "Karena magnitudonya termasuk yang terbesar di dunia", "Karena terjadi pada malam hari"], correct: 0, explanation: "Artikel menjelaskan pusat gempa sekitar 10 km dan dekat permukiman, sehingga guncangan di permukaan sangat kuat." },
      { question: "Sesar yang diidentifikasi BMKG sebagai sumber gempa ini disebut…", options: ["Sesar Palu-Koro", "Sesar Cugenang", "Sesar Lembang", "Sesar Semangko"], correct: 1, explanation: "BMKG menamai sumber gempa ini Sesar Cugenang." },
      { question: "Faktor apa yang ikut memperbesar jumlah korban menurut artikel?", options: ["Banyak bangunan tidak dirancang tahan gempa", "Tidak ada bantuan sama sekali", "Warga menolak dievakuasi", "Gempa terjadi berulang setiap hari selama setahun"], correct: 0, explanation: "Banyak bangunan, misalnya dinding bata tanpa tulangan memadai, mudah runtuh saat guncangan." },
      { question: "Sebuah unggahan media sosial berkata, \"Gempa Cianjur bisa diramal seminggu sebelumnya.\" Sikap paling tepat adalah…", options: ["Langsung membagikannya agar orang waspada", "Meragukannya dan mengecek ke BMKG, karena gempa belum bisa diprediksi waktunya secara pasti", "Percaya karena banyak yang menyukai unggahan itu", "Menghapus aplikasi media sosial"], correct: 1, explanation: "Klaim seperti ini tidak didukung sumber dalam artikel. Cek dulu ke lembaga resmi seperti BMKG." },
      { question: "Mengapa sebagian warga direkomendasikan untuk direlokasi?", options: ["Karena zona di sekitar jalur sesar tidak aman untuk hunian", "Karena tanahnya akan dijadikan pabrik", "Karena warga meminta pindah ke kota besar", "Karena rumah lama terlalu kecil"], correct: 0, explanation: "BMKG merekomendasikan zona di sekitar jalur Sesar Cugenang tidak dijadikan kawasan hunian." },
    ],
  },
  {
    id: "erupsi-semeru-2021",
    headline: "Awan Panas Semeru 2021: Desa yang Tertutup Abu dalam Sekejap",
    summary:
      "Awan panas guguran dari Gunung Semeru melanda sejumlah desa di Lumajang pada Desember 2021. Apa itu awan panas dan mengapa begitu berbahaya?",
    category: "bencana",
    provinces: ["Jawa Timur"],
    locationLabel: "Kabupaten Lumajang, Jawa Timur",
    coords: [112.92, -8.11],
    eventDate: "2021-12-04",
    publishedAt: "2021-12-04",
    lastChecked: PREPARED,
    status: "arsip",
    verificationNote: PREP_NOTE,
    article: [
      "Sabtu sore, 4 Desember 2021, langit di sekitar Gunung Semeru, gunung tertinggi di Pulau Jawa, mendadak gelap. Awan panas guguran meluncur dari puncak gunung menuruni lembah sungai dan mencapai permukiman di Kabupaten Lumajang, Jawa Timur. Dalam waktu singkat, rumah, ladang, dan kendaraan di beberapa desa tertimbun abu dan material vulkanik.",
      "Supaya paham kenapa kejadian ini begitu mematikan, kita perlu tahu dulu apa itu awan panas guguran. Istilah ini merujuk pada campuran gas panas, abu, dan bebatuan yang runtuh dari kubah atau ujung aliran lava lalu meluncur sangat cepat menuruni lereng. Suhunya bisa mencapai ratusan derajat Celsius, sehingga hampir mustahil untuk menghindarinya jika sudah terlalu dekat. Pada kejadian ini, curah hujan tinggi juga diduga ikut memicu runtuhnya material di sekitar puncak.",
      "Dampaknya berat bagi warga. Puluhan orang meninggal dunia dan ribuan orang mengungsi. Jembatan Gladak Perak, penghubung penting antara Lumajang dan Malang, putus diterjang material, sehingga jalur transportasi terganggu. Banyak warga yang bekerja sebagai petani dan penambang pasir di aliran sungai kehilangan mata pencaharian untuk sementara waktu.",
      "Setelah kejadian, pemerintah melakukan evakuasi dan kemudian membangun hunian bagi warga yang rumahnya berada di zona berbahaya. Badan Geologi melalui pos pengamatan gunung api terus memantau aktivitas Semeru dan mengeluarkan status serta rekomendasi jarak aman. Peristiwa ini juga memicu diskusi publik tentang seberapa cepat informasi peringatan sampai ke warga di lereng gunung.",
      "Semeru mengingatkan kita bahwa tinggal di negeri dengan banyak gunung api berarti harus akrab dengan informasi kebencanaan. Peringatan resmi hanya berguna jika sampai ke warga, dipahami, dan diikuti. Menurutmu, bagaimana cara terbaik menyampaikan peringatan bahaya kepada warga yang tinggal jauh dari kota?",
    ],
    emas2045:
      "Hubungannya dengan Indonesia Emas 2045 terlihat pada ketahanan wilayah. Daerah di sekitar gunung api sering subur dan menjadi sumber penghidupan, tetapi pembangunan jangka panjang di sana hanya berkelanjutan jika disertai tata ruang yang memperhitungkan risiko dan sistem peringatan dini yang menjangkau semua warga.",
    sources: [
      { name: "Wikipedia Indonesia – Letusan Semeru 2021", url: "https://id.wikipedia.org/wiki/Letusan_Semeru_2021", kind: "ensiklopedia" },
      { name: "Wikipedia – 2021 Semeru eruption", url: "https://en.wikipedia.org/wiki/2021_Semeru_eruption", kind: "ensiklopedia" },
      { name: "MAGMA Indonesia / PVMBG Badan Geologi (beranda)", url: "https://vsi.esdm.go.id", kind: "lembaga resmi", note: "Lembaga pemantau gunung api. Tautan ke beranda." },
    ],
    quiz: [
      { question: "Apa yang dimaksud dengan awan panas guguran?", options: ["Awan hujan yang sangat tebal", "Campuran gas panas, abu, dan batuan yang meluncur cepat menuruni lereng", "Asap dari kebakaran hutan di sekitar gunung", "Kabut pagi di puncak gunung"], correct: 1, explanation: "Artikel menjelaskan awan panas guguran sebagai campuran gas panas, abu, dan batuan yang meluncur sangat cepat." },
      { question: "Infrastruktur penting apa yang putus akibat erupsi ini?", options: ["Bandara Juanda", "Jembatan Gladak Perak", "Jalan tol Trans-Jawa", "Pelabuhan Tanjung Perak"], correct: 1, explanation: "Jembatan Gladak Perak yang menghubungkan Lumajang dan Malang putus diterjang material." },
      { question: "Faktor apa yang diduga ikut memicu runtuhnya material di puncak?", options: ["Gempa besar di laut", "Curah hujan tinggi", "Aktivitas tambang emas", "Angin topan"], correct: 1, explanation: "Artikel menyebut curah hujan tinggi diduga ikut memicu runtuhnya material, ditulis sebagai dugaan, bukan kepastian." },
      { question: "Lembaga mana yang tepat dijadikan rujukan untuk status gunung api?", options: ["Akun gosip di media sosial", "Badan Geologi / PVMBG", "Grup pesan berantai", "Situs hiburan"], correct: 1, explanation: "Badan Geologi melalui PVMBG memantau gunung api dan mengeluarkan status resmi." },
      { question: "Pelajaran utama yang ditekankan artikel adalah…", options: ["Gunung api bisa dicegah meletus", "Peringatan resmi berguna jika sampai ke warga, dipahami, dan diikuti", "Warga sebaiknya tidak percaya pemerintah", "Semeru tidak akan aktif lagi"], correct: 1, explanation: "Penutup artikel menekankan pentingnya peringatan yang sampai dan dipahami warga." },
    ],
  },
  {
    id: "gempa-tsunami-palu-2018",
    headline: "Palu 2018: Gempa, Tsunami, dan Tanah yang \"Mencair\"",
    summary:
      "Gempa besar di Sulawesi Tengah memicu tsunami dan likuefaksi sekaligus. Kejadian ini mengajarkan banyak hal tentang tanah tempat kita berpijak.",
    category: "bencana",
    provinces: ["Sulawesi Tengah"],
    locationLabel: "Kota Palu & Kabupaten Donggala, Sulawesi Tengah",
    coords: [119.87, -0.9],
    eventDate: "2018-09-28",
    publishedAt: "2018-09-28",
    lastChecked: PREPARED,
    status: "arsip",
    verificationNote: PREP_NOTE,
    article: [
      "Pernah dengar istilah likuefaksi? Bagi warga Palu, kata ini bukan lagi istilah buku pelajaran. Pada Jumat petang, 28 September 2018, gempa bermagnitudo 7,4 menurut BMKG mengguncang Sulawesi Tengah. Tak lama kemudian, gelombang tsunami menerjang pesisir Teluk Palu, sementara di beberapa kelurahan tanah tiba-tiba kehilangan kekuatannya dan bergerak seperti lumpur.",
      "Gempa ini berkaitan dengan Sesar Palu-Koro, salah satu sesar aktif yang membelah Sulawesi. Yang membuat para ilmuwan terkejut adalah tsunaminya, karena gempa jenis sesar geser seperti ini biasanya jarang menimbulkan tsunami besar. Para peneliti menduga bentuk Teluk Palu yang sempit dan memanjang, serta longsoran di dasar laut, ikut memperbesar gelombang.",
      "Likuefaksi terjadi ketika tanah berpasir yang jenuh air berguncang kuat. Butiran tanah kehilangan ikatan, sehingga tanah berperilaku seperti cairan. Di kawasan seperti Petobo dan Balaroa, rumah-rumah bergeser, tenggelam, atau hancur karena tanah di bawahnya ikut mengalir.",
      "Gabungan gempa, tsunami, dan likuefaksi menyebabkan ribuan orang meninggal dunia atau dinyatakan hilang, dan ratusan ribu orang harus mengungsi. Jaringan listrik, komunikasi, dan jalan terputus, sehingga bantuan sempat sulit menjangkau daerah terdampak pada hari-hari pertama.",
      "Dalam masa pemulihan, kawasan yang terkena likuefaksi parah dinilai tidak aman untuk dibangun kembali sebagai permukiman. Warga dipindahkan ke hunian sementara lalu hunian tetap di lokasi lain. Proses ini tidak mudah karena menyangkut tanah, mata pencaharian, dan ikatan sosial warga dengan tempat tinggal lamanya.",
      "Palu mengajarkan bahwa memahami jenis tanah sama pentingnya dengan memahami gempa itu sendiri. Pertanyaan untukmu: apakah kamu tahu jenis risiko bencana di daerah tempat tinggalmu?",
    ],
    emas2045:
      "Untuk Indonesia Emas 2045, kejadian Palu menunjukkan bahwa pembangunan kota harus berbasis data kebencanaan, misalnya peta zona rawan likuefaksi. Hubungannya bersifat jangka panjang: kota yang dibangun dengan memperhatikan risiko akan lebih sedikit kehilangan nyawa dan biaya ketika bencana datang.",
    sources: [
      { name: "Wikipedia Indonesia – Gempa bumi dan tsunami Sulawesi 2018", url: "https://id.wikipedia.org/wiki/Gempa_bumi_dan_tsunami_Sulawesi_2018", kind: "ensiklopedia" },
      { name: "Wikipedia – 2018 Sulawesi earthquake and tsunami", url: "https://en.wikipedia.org/wiki/2018_Sulawesi_earthquake_and_tsunami", kind: "ensiklopedia" },
      { name: "BMKG (beranda resmi)", url: "https://www.bmkg.go.id", kind: "lembaga resmi" },
    ],
    quiz: [
      { question: "Apa itu likuefaksi menurut artikel?", options: ["Banjir akibat hujan deras", "Tanah berpasir jenuh air kehilangan kekuatan dan berperilaku seperti cairan saat berguncang", "Lava yang mengalir dari gunung", "Retakan kecil di jalan"], correct: 1, explanation: "Likuefaksi terjadi saat tanah jenuh air berguncang kuat sehingga butirannya kehilangan ikatan." },
      { question: "Sesar yang berkaitan dengan gempa Palu 2018 adalah…", options: ["Sesar Palu-Koro", "Sesar Cugenang", "Sesar Sumatra", "Sesar Opak"], correct: 0, explanation: "Artikel menyebut Sesar Palu-Koro sebagai sesar aktif terkait." },
      { question: "Mengapa tsunami Palu membuat ilmuwan terkejut?", options: ["Karena terjadi di danau", "Karena gempa sesar geser jarang menimbulkan tsunami besar", "Karena tidak ada gempa sebelumnya", "Karena terjadi di musim kemarau"], correct: 1, explanation: "Gempa sesar geser biasanya jarang memicu tsunami besar; bentuk teluk dan longsoran bawah laut diduga ikut berperan." },
      { question: "Pernyataan \"bentuk Teluk Palu memperbesar tsunami\" dalam artikel ditulis sebagai…", options: ["Fakta pasti yang sudah final", "Dugaan para peneliti", "Opini penulis tanpa dasar", "Rumor media sosial"], correct: 1, explanation: "Artikel memakai kata \"menduga\". Penting membedakan dugaan ilmiah dari fakta yang sudah pasti." },
      { question: "Mengapa kawasan likuefaksi parah tidak dibangun kembali sebagai permukiman?", options: ["Karena dinilai tidak aman", "Karena akan dijadikan bandara", "Karena warga sudah pindah ke luar negeri", "Karena tanahnya dijual"], correct: 0, explanation: "Kawasan itu dinilai tidak aman, sehingga warga dipindahkan ke lokasi lain." },
    ],
  },
  {
    id: "siklon-seroja-ntt-2021",
    headline: "Siklon Seroja 2021: Badai Langka yang Menerjang Nusa Tenggara Timur",
    summary:
      "Siklon tropis yang terbentuk sangat dekat dengan daratan memicu banjir bandang dan longsor di NTT. Apa hubungannya dengan perubahan iklim?",
    category: "lingkungan",
    provinces: ["Nusa Tenggara Timur", "Nusa Tenggara Barat"],
    locationLabel: "Flores Timur, Lembata, Alor, Kupang (NTT)",
    coords: [123.6, -8.4],
    eventDate: "2021-04-04",
    publishedAt: "2021-04-04",
    lastChecked: PREPARED,
    status: "arsip",
    verificationNote: PREP_NOTE,
    article: [
      "Indonesia biasanya jarang dilalui siklon tropis karena letaknya dekat garis khatulistiwa. Namun pada awal April 2021, sebuah siklon yang kemudian dinamai Seroja tumbuh di perairan selatan Indonesia, sangat dekat dengan daratan Nusa Tenggara Timur. Hujan ekstrem dan angin kencang yang dibawanya memicu banjir bandang serta tanah longsor di berbagai pulau.",
      "Siklon tropis adalah sistem badai berputar yang terbentuk di atas laut hangat. Biasanya siklon tumbuh jauh dari Indonesia, sehingga yang kita rasakan hanya dampak tidak langsung seperti hujan atau gelombang tinggi. Seroja berbeda karena pusatnya berada sangat dekat dengan pulau-pulau NTT, sehingga dampaknya langsung terasa. BMKG ketika itu menyebut kejadian ini tidak biasa.",
      "Daerah seperti Pulau Adonara di Flores Timur, Lembata, Alor, dan wilayah Kupang termasuk yang terdampak parah. Lebih dari seratus orang meninggal dunia, banyak orang hilang, dan ribuan rumah rusak. Banjir bandang membawa lumpur dan batu dari perbukitan ke permukiman, sementara akses ke beberapa pulau kecil sempat terputus sehingga bantuan sulit dikirim.",
      "## Apakah ini karena perubahan iklim?",
      "Pertanyaan ini wajar muncul, tetapi jawabannya perlu hati-hati. Para ahli meteorologi menjelaskan bahwa suhu permukaan laut yang hangat menjadi salah satu syarat siklon tumbuh, dan pemanasan global berpotensi membuat kondisi itu lebih sering terjadi. Namun, menghubungkan satu kejadian tertentu secara langsung dengan perubahan iklim membutuhkan kajian khusus. Jadi, yang lebih tepat dikatakan adalah perubahan iklim dapat meningkatkan risiko kejadian ekstrem, bukan bahwa Seroja pasti disebabkan olehnya.",
      "Seroja menunjukkan bahwa daerah yang jarang mengalami badai pun perlu siap. Pertanyaan pentingnya: apakah sistem peringatan dini dan tata ruang kita sudah memperhitungkan cuaca ekstrem yang dulu dianggap langka?",
    ],
    emas2045:
      "Kaitannya dengan Indonesia Emas 2045 ada pada keberlanjutan lingkungan dan ketahanan daerah kepulauan. Wilayah timur Indonesia yang terdiri dari banyak pulau kecil membutuhkan infrastruktur dan sistem logistik yang tetap berfungsi saat cuaca ekstrem. Hubungan ini bersifat potensial: pengalaman Seroja menjadi bahan perencanaan, bukan bukti bahwa masalahnya sudah teratasi.",
    sources: [
      { name: "Wikipedia – Cyclone Seroja", url: "https://en.wikipedia.org/wiki/Cyclone_Seroja", kind: "ensiklopedia", note: "Berisi rujukan ke BMKG dan lembaga meteorologi lain." },
      { name: "BMKG (beranda resmi)", url: "https://www.bmkg.go.id", kind: "lembaga resmi" },
      { name: "BNPB (beranda resmi)", url: "https://bnpb.go.id", kind: "lembaga resmi", note: "Lembaga penanggulangan bencana. Tautan ke beranda." },
    ],
    quiz: [
      { question: "Mengapa Siklon Seroja dianggap tidak biasa?", options: ["Karena terbentuk di gurun", "Karena pusatnya sangat dekat dengan daratan NTT", "Karena terjadi di musim salju", "Karena tidak membawa hujan"], correct: 1, explanation: "Siklon biasanya tumbuh jauh dari Indonesia, sedangkan Seroja sangat dekat dengan pulau-pulau NTT." },
      { question: "Siklon tropis terbentuk di atas…", options: ["Laut hangat", "Pegunungan bersalju", "Danau beku", "Gurun pasir"], correct: 0, explanation: "Siklon tropis adalah badai berputar yang tumbuh di atas laut hangat." },
      { question: "Pernyataan mana yang paling akurat menurut artikel?", options: ["Seroja pasti disebabkan oleh perubahan iklim", "Perubahan iklim dapat meningkatkan risiko kejadian ekstrem, tetapi kaitan langsung dengan satu kejadian butuh kajian khusus", "Perubahan iklim tidak ada hubungannya dengan cuaca", "Siklon hanya terjadi karena polusi kota"], correct: 1, explanation: "Artikel membedakan risiko yang meningkat dari klaim sebab-akibat langsung." },
      { question: "Mengapa bantuan sempat sulit dikirim?", options: ["Akses ke beberapa pulau kecil terputus", "Tidak ada yang mau membantu", "Bantuan dilarang pemerintah", "Semua bandara di Indonesia tutup"], correct: 0, explanation: "Banjir dan longsor memutus akses ke beberapa pulau kecil." },
      { question: "Jenis bencana yang dipicu Seroja menurut artikel adalah…", options: ["Gempa dan tsunami", "Banjir bandang dan tanah longsor", "Erupsi gunung api", "Kekeringan panjang"], correct: 1, explanation: "Hujan ekstrem Seroja memicu banjir bandang dan longsor." },
    ],
  },
  {
    id: "karhutla-kabut-asap-2019",
    headline: "Kabut Asap 2019: Saat Lahan Gambut Terbakar dan Sekolah Diliburkan",
    summary:
      "Kebakaran hutan dan lahan pada musim kemarau 2019 membuat kabut asap menyelimuti Sumatra dan Kalimantan, bahkan sampai ke negara tetangga.",
    category: "lingkungan",
    provinces: ["Riau", "Jambi", "Sumatera Selatan", "Kalimantan Tengah", "Kalimantan Barat"],
    locationLabel: "Riau, Jambi, Sumatera Selatan, Kalimantan Tengah, Kalimantan Barat",
    coords: [101.45, 0.5],
    eventDate: "2019-09-01",
    publishedAt: "2019-09-01",
    lastChecked: PREPARED,
    status: "arsip",
    verificationNote: PREP_NOTE + " Tanggal peristiwa ditulis September 2019 sebagai puncak kabut asap; kebakaran berlangsung selama berbulan-bulan.",
    article: [
      "Bayangkan bangun pagi dan langit berwarna kuning kecokelatan, matahari tampak seperti bola redup, dan sekolah mengumumkan libur karena udara tidak sehat. Itulah yang dialami banyak pelajar di Sumatra dan Kalimantan pada musim kemarau 2019, ketika kebakaran hutan dan lahan, sering disingkat karhutla, menimbulkan kabut asap tebal.",
      "Sebagian besar asap berasal dari terbakarnya lahan gambut. Gambut adalah tanah yang terbentuk dari sisa tumbuhan yang membusuk selama ribuan tahun dan menyimpan banyak karbon. Saat dikeringkan, misalnya dengan membuat kanal untuk perkebunan, gambut menjadi sangat mudah terbakar. Apinya bisa menjalar di bawah permukaan tanah sehingga sulit dipadamkan dan menghasilkan asap yang sangat pekat. Musim kemarau yang lebih kering pada tahun itu memperparah keadaan.",
      "Dampaknya terasa pada kesehatan, pendidikan, dan ekonomi. Banyak warga mengalami gangguan pernapasan atau ISPA (infeksi saluran pernapasan akut). Sekolah di sejumlah daerah meliburkan siswa, penerbangan terganggu karena jarak pandang pendek, dan asap terbawa angin sampai ke Malaysia dan Singapura sehingga menjadi isu antarnegara.",
      "Pemerintah mengerahkan pemadaman dari darat dan udara, termasuk menggunakan bom air dari helikopter dan upaya membuat hujan buatan. Aparat penegak hukum juga menyelidiki pihak yang diduga membakar lahan, baik perorangan maupun perusahaan. Perlu dicatat bahwa dugaan pembakaran harus dibuktikan melalui proses hukum, sehingga tidak semua tuduhan yang beredar bisa dianggap fakta.",
      "Dalam jangka panjang, solusi yang banyak dibahas adalah restorasi gambut, yaitu membasahi kembali gambut yang kering agar tidak mudah terbakar, serta pengawasan pembukaan lahan. Pertanyaannya, bagaimana menyeimbangkan kebutuhan ekonomi perkebunan dengan perlindungan lingkungan dan kesehatan warga?",
    ],
    emas2045:
      "Isu ini berkaitan dengan dua hal penting menuju Indonesia Emas 2045: kesehatan generasi muda dan keberlanjutan lingkungan. Paparan asap berulang dapat mengganggu kesehatan dan hari belajar pelajar, sementara gambut yang terbakar melepaskan karbon yang berdampak pada iklim. Mencegah karhutla berarti melindungi sumber daya manusia sekaligus lingkungan.",
    sources: [
      { name: "Wikipedia – 2019 Southeast Asian haze", url: "https://en.wikipedia.org/wiki/2019_Southeast_Asian_haze", kind: "ensiklopedia", note: "Rangkuman dengan rujukan ke laporan pemerintah dan media regional." },
      { name: "BNPB (beranda resmi)", url: "https://bnpb.go.id", kind: "lembaga resmi" },
      { name: "BMKG (beranda resmi)", url: "https://www.bmkg.go.id", kind: "lembaga resmi", note: "Memantau titik panas dan kualitas udara." },
    ],
    quiz: [
      { question: "Mengapa lahan gambut yang kering mudah terbakar?", options: ["Karena terbuat dari batu", "Karena tersusun dari sisa tumbuhan yang menyimpan banyak karbon dan menjadi sangat kering", "Karena selalu tergenang air", "Karena berada di puncak gunung"], correct: 1, explanation: "Gambut terbentuk dari sisa tumbuhan; saat dikeringkan, ia sangat mudah terbakar." },
      { question: "Mengapa api di lahan gambut sulit dipadamkan?", options: ["Api bisa menjalar di bawah permukaan tanah", "Karena tidak ada air di Indonesia", "Karena apinya sangat kecil", "Karena hanya terjadi di malam hari"], correct: 0, explanation: "Api gambut dapat menjalar di bawah permukaan sehingga sulit dijangkau." },
      { question: "Dampak kabut asap terhadap pendidikan menurut artikel adalah…", options: ["Sekolah di sejumlah daerah diliburkan", "Ujian nasional dihapus permanen", "Semua sekolah pindah ke luar negeri", "Tidak ada dampak"], correct: 0, explanation: "Kualitas udara yang buruk membuat sejumlah sekolah meliburkan siswa." },
      { question: "Sebuah unggahan menyebut \"Perusahaan X pasti pelaku pembakaran\" tanpa bukti. Bagaimana menyikapinya?", options: ["Langsung percaya dan menyebarkannya", "Menganggapnya dugaan sampai ada bukti dan proses hukum", "Mengabaikan semua berita tentang karhutla", "Membuat unggahan tandingan tanpa sumber"], correct: 1, explanation: "Artikel menekankan bahwa dugaan pembakaran harus dibuktikan lewat proses hukum." },
      { question: "Apa yang dimaksud restorasi gambut?", options: ["Menambang gambut untuk bahan bakar", "Membasahi kembali gambut yang kering agar tidak mudah terbakar", "Menanam sawit di atas gambut", "Membakar gambut secara terkendali"], correct: 1, explanation: "Restorasi gambut berarti membasahi kembali gambut yang kering." },
    ],
  },
  {
    id: "ibu-kota-nusantara",
    headline: "Ibu Kota Nusantara: Memindahkan Pusat Pemerintahan ke Kalimantan Timur",
    summary:
      "Pemerintah memutuskan memindahkan ibu kota dari Jakarta ke Kalimantan Timur. Apa alasannya, dan apa saja kritik yang muncul?",
    category: "infrastruktur",
    provinces: ["Kalimantan Timur"],
    locationLabel: "Penajam Paser Utara & Kutai Kartanegara, Kalimantan Timur",
    coords: [116.7, -0.97],
    eventDate: "2022-02-15",
    publishedAt: "2022-02-15",
    lastChecked: PREPARED,
    status: "arsip",
    verificationNote:
      PREP_NOTE + " Tanggal acuan adalah pengesahan UU No. 3 Tahun 2022. Proyek ini terus berkembang; status, jadwal, dan anggaran terbaru belum ditelusuri sehingga isu ditandai Arsip.",
    article: [
      "Pernahkah kamu membayangkan ibu kota Indonesia tidak lagi berada di Jakarta? Pada Agustus 2019, Presiden Joko Widodo mengumumkan rencana memindahkan ibu kota ke sebagian wilayah Kabupaten Penajam Paser Utara dan Kabupaten Kutai Kartanegara di Kalimantan Timur. Rencana itu kemudian diberi dasar hukum melalui Undang-Undang Nomor 3 Tahun 2022 tentang Ibu Kota Negara, dan ibu kota baru diberi nama Nusantara.",
      "Pemerintah menyampaikan beberapa alasan. Jakarta menghadapi beban berat seperti kepadatan penduduk, kemacetan, banjir, dan penurunan muka tanah di sejumlah kawasan pesisir. Selain itu, pembangunan ekonomi Indonesia dinilai terlalu terpusat di Pulau Jawa. Dengan memindahkan pusat pemerintahan ke Kalimantan, pemerintah berharap pertumbuhan bisa lebih merata ke wilayah lain.",
      "Rencana sebesar ini tentu memicu perdebatan. Sejumlah pengamat lingkungan mengkhawatirkan dampak pembangunan terhadap hutan dan satwa di Kalimantan. Ada pula pertanyaan tentang besarnya biaya dan sumber pembiayaannya, serta bagaimana nasib masyarakat lokal dan masyarakat adat yang telah lama tinggal di kawasan tersebut. Pemerintah menyatakan konsep kota hutan yang berkelanjutan, tetapi apakah konsep itu terwujud baru bisa dinilai seiring berjalannya pembangunan.",
      "Pembangunan fisik berlangsung bertahap, dimulai dari kawasan inti pemerintahan. Pada 17 Agustus 2024, upacara peringatan kemerdekaan untuk pertama kalinya juga digelar di IKN. Meski begitu, pemindahan ibu kota adalah proses jangka panjang yang melibatkan pemindahan aparatur negara, penyediaan perumahan, air bersih, dan transportasi, sehingga perkembangannya perlu terus dipantau dari sumber resmi dan media yang kredibel.",
      "Saat membaca berita tentang IKN, cobalah membedakan mana yang sudah terjadi, mana yang masih rencana, dan mana yang merupakan pendapat. Klaim seperti \"IKN akan menjadi kota terhijau di dunia\" adalah target atau harapan, bukan fakta yang sudah terbukti.",
    ],
    emas2045:
      "IKN sering dikaitkan langsung dengan visi Indonesia Emas 2045, terutama pemerataan pembangunan antarwilayah. Namun hubungan ini masih berupa tujuan: apakah pemindahan ibu kota benar-benar membuat pembangunan lebih merata dan berkelanjutan baru bisa dibuktikan dalam jangka panjang melalui data, bukan sekadar janji.",
    sources: [
      { name: "Wikipedia Indonesia – Ibu Kota Nusantara", url: "https://id.wikipedia.org/wiki/Ibu_Kota_Nusantara", kind: "ensiklopedia" },
      { name: "Wikipedia – Nusantara (city)", url: "https://en.wikipedia.org/wiki/Nusantara_(city)", kind: "ensiklopedia" },
      { name: "Otorita Ibu Kota Nusantara (beranda resmi)", url: "https://www.ikn.go.id", kind: "lembaga resmi", note: "Sumber resmi pemerintah; perlu dibaca kritis karena merupakan pihak pelaksana proyek." },
    ],
    quiz: [
      { question: "Dasar hukum pemindahan ibu kota yang disebut dalam artikel adalah…", options: ["UU Nomor 3 Tahun 2022", "UUD 1945 Pasal 33", "Peraturan Daerah DKI Jakarta", "Keputusan Gubernur Kalimantan Timur"], correct: 0, explanation: "Artikel menyebut UU Nomor 3 Tahun 2022 tentang Ibu Kota Negara." },
      { question: "Salah satu alasan pemerintah memindahkan ibu kota adalah…", options: ["Jakarta menghadapi kepadatan, banjir, dan penurunan muka tanah", "Kalimantan tidak memiliki hutan", "Jakarta akan dijadikan pelabuhan internasional saja", "Atas permintaan negara lain"], correct: 0, explanation: "Beban Jakarta dan pemerataan pembangunan adalah alasan yang disampaikan pemerintah." },
      { question: "Pernyataan \"IKN akan menjadi kota terhijau di dunia\" termasuk…", options: ["Fakta yang sudah terbukti", "Target atau harapan", "Data statistik resmi", "Hasil penelitian yang sudah final"], correct: 1, explanation: "Artikel menegaskan klaim seperti itu adalah target, bukan fakta yang terbukti." },
      { question: "Kritik apa yang muncul terhadap proyek IKN?", options: ["Dampak lingkungan, biaya, dan nasib masyarakat lokal", "Lokasinya terlalu dekat dengan Jakarta", "Tidak ada yang mengkritik", "Namanya terlalu panjang"], correct: 0, explanation: "Artikel menyebut kekhawatiran lingkungan, pembiayaan, dan masyarakat adat." },
      { question: "Mengapa situs resmi Otorita IKN tetap perlu dibaca secara kritis?", options: ["Karena situsnya sering mati", "Karena merupakan pihak pelaksana proyek sehingga punya kepentingan", "Karena ditulis dalam bahasa asing", "Karena tidak resmi"], correct: 1, explanation: "Sumber resmi penting, tetapi pembaca perlu membandingkannya dengan sumber independen." },
    ],
  },
  {
    id: "kurikulum-merdeka",
    headline: "Kurikulum Merdeka: Mengubah Cara Belajar di Sekolah",
    summary:
      "Diluncurkan pada 2022 sebagai pilihan bagi sekolah, Kurikulum Merdeka membawa projek dan pembelajaran yang lebih fleksibel. Apa yang sebenarnya berubah?",
    category: "pendidikan",
    provinces: ["DKI Jakarta"],
    locationLabel: "Nasional (kebijakan pemerintah pusat, Jakarta)",
    coords: [106.83, -6.2],
    eventDate: "2022-02-11",
    publishedAt: "2022-02-11",
    lastChecked: PREPARED,
    status: "arsip",
    verificationNote:
      PREP_NOTE + " Kebijakan kurikulum dapat berubah seiring pergantian pemerintahan; perkembangan terbaru belum ditelusuri.",
    article: [
      "Kalau kamu pernah mengerjakan projek kelompok tentang kearifan lokal atau gaya hidup berkelanjutan di sekolah, besar kemungkinan itu bagian dari Kurikulum Merdeka. Kurikulum ini diluncurkan pemerintah pada Februari 2022 oleh Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi sebagai bagian dari program Merdeka Belajar.",
      "Latar belakangnya berkaitan dengan pandemi COVID-19. Selama sekolah ditutup dan pembelajaran berlangsung jarak jauh, banyak siswa tertinggal dalam kemampuan membaca dan berhitung. Kondisi ini sering disebut learning loss atau kehilangan pembelajaran. Pemerintah menawarkan Kurikulum Merdeka sebagai salah satu opsi pemulihan, dengan materi yang lebih sedikit tetapi lebih mendalam, sehingga guru punya waktu memastikan siswa benar-benar paham.",
      "Beberapa perubahan yang terasa di kelas antara lain adanya Projek Penguatan Profil Pelajar Pancasila, yaitu kegiatan berbasis projek di luar mata pelajaran biasa. Di jenjang SMA, siswa kelas akhir dapat memilih mata pelajaran sesuai minat, tidak lagi terbagi kaku ke jurusan IPA dan IPS. Guru juga didorong menyesuaikan cara mengajar dengan kemampuan siswa yang berbeda-beda.",
      "Pada awalnya sekolah bebas memilih apakah akan menerapkan kurikulum ini. Pada 2024, pemerintah menetapkannya sebagai kurikulum nasional melalui peraturan menteri. Penerapannya tidak selalu mulus: sebagian guru merasa membutuhkan pelatihan lebih banyak, dan kesiapan sekolah di kota dan di daerah terpencil bisa sangat berbeda.",
      "Apakah Kurikulum Merdeka berhasil meningkatkan hasil belajar? Pertanyaan ini hanya bisa dijawab dengan evaluasi dan data jangka panjang, bukan dengan kesan sesaat. Sebagai pelajar, kamu juga punya pengalaman langsung. Menurutmu, bagian mana yang paling membantu, dan bagian mana yang masih perlu diperbaiki?",
    ],
    emas2045:
      "Pendidikan adalah inti dari pembangunan sumber daya manusia menuju Indonesia Emas 2045. Kurikulum Merdeka dimaksudkan membentuk pelajar yang mampu berpikir kritis dan kreatif. Namun, kontribusinya terhadap tujuan itu masih harus dibuktikan melalui evaluasi, sehingga hubungan ini sebaiknya dipahami sebagai harapan kebijakan, bukan hasil yang sudah terukur.",
    sources: [
      { name: "Wikipedia Indonesia – Kurikulum Merdeka", url: "https://id.wikipedia.org/wiki/Kurikulum_Merdeka", kind: "ensiklopedia" },
    ],
    quiz: [
      { question: "Kapan Kurikulum Merdeka diluncurkan menurut artikel?", options: ["Februari 2022", "Januari 2013", "Agustus 1945", "Desember 2019"], correct: 0, explanation: "Kurikulum Merdeka diluncurkan pada Februari 2022." },
      { question: "Apa yang dimaksud learning loss?", options: ["Kehilangan buku pelajaran", "Kehilangan kemampuan belajar akibat gangguan seperti pandemi", "Libur sekolah panjang yang menyenangkan", "Nilai rapor yang hilang"], correct: 1, explanation: "Learning loss adalah ketertinggalan kemampuan belajar, misalnya akibat pembelajaran jarak jauh." },
      { question: "Apa perubahan di jenjang SMA menurut artikel?", options: ["Siswa kelas akhir bisa memilih mata pelajaran sesuai minat", "Tidak ada lagi ujian sama sekali", "Sekolah hanya tiga hari seminggu", "Semua pelajaran diganti olahraga"], correct: 0, explanation: "Siswa SMA kelas akhir dapat memilih mata pelajaran, tidak lagi kaku ke jurusan IPA/IPS." },
      { question: "Pernyataan \"Kurikulum Merdeka sudah terbukti membuat semua siswa lebih pintar\" adalah…", options: ["Fakta yang didukung artikel", "Klaim yang tidak didukung; keberhasilan perlu dibuktikan dengan evaluasi jangka panjang", "Data resmi kementerian", "Kesimpulan para siswa"], correct: 1, explanation: "Artikel menegaskan keberhasilan hanya bisa dinilai lewat evaluasi dan data." },
      { question: "Tantangan penerapan yang disebut artikel adalah…", options: ["Kebutuhan pelatihan guru dan perbedaan kesiapan sekolah", "Siswa tidak mau sekolah", "Kurikulum hanya untuk sekolah swasta", "Buku dilarang dipakai"], correct: 0, explanation: "Artikel menyebut kebutuhan pelatihan guru dan kesenjangan kesiapan sekolah." },
    ],
  },
];

export function getIssue(id: string) {
  return ISSUES.find((i) => i.id === id);
}
