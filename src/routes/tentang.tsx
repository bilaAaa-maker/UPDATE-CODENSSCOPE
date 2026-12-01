import { createFileRoute } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";
import { MASCOTS } from "@/lib/mascot";

export const Route = createFileRoute("/tentang")({
  head: () => ({
    meta: [
      { title: "Tentang" },
      { name: "description", content: "Arti nama, misi, dan tujuan pendidikan NUSASCOPE sebagai platform literasi berita untuk pelajar SMA Indonesia." },
      { property: "og:title", content: "Tentang NUSASCOPE" },
      { property: "og:description", content: "Melihat Indonesia, Memahami Informasi." },
    ],
  }),
  component: Tentang,
});

const teamMembers = [
  {
    name: "Muhammad Zaim Ibrahim Adzka",
    role: "Mentor",
    desc: "Memimpin visi strategis, koordinasi tim, dan memastikan seluruh tujuan proyek NUSASCOPE tercapai dengan baik.",
    image: "/images/team/paazka.webp",  
  },
  {
    name: "Alya Maritza Azzahra Fanani",
    role: "Leader",
    desc: "Memimpin visi strategis, koordinasi tim, dan memastikan seluruh tujuan proyek NUSASCOPE tercapai dengan baik.",
    image: "/images/team/marit.webp", 
  },
  {
    name: "Isnaini Lainahtul Jannah",
    role: "Backup Leader",
    desc: "Mendukung kelancaran operasional tim, membantu manajemen tugas, dan siap mengambil alih kepemimpinan saat dibutuhkan.",
    image: "/images/team/aina.webp",
  },
  {
    name: "Asyifa Salsa Billah Firdausy",
    role: "Lead of Web Development",
    desc: "Full-stack code wizard di balik layar yang meracik kode, membangun peta interaktif, dan menghidupkan seluruh sistem web NUSASCOPE.",
    image: "/images/team/bilaa.webp",
  },
  {
    name: "Audy Almira Jehan Sutansyach",
    role: "Issue & Data Collection Specialist",
    desc: "Bertanggung jawab penuh atas pengumpulan isu, kurasi data berita faktual, dan verifikasi sumber informasi terpercaya.",
    image: "/images/team/audy.webp",
  },
  {
    name: "Fivi Aulia Nurafifah",
    role: "Public Speaking & Presentation Lead",
    desc: "Garda terdepan saat presentasi, menjelaskan platform, dan membawakan gagasan NUSASCOPE dengan memukau di depan audiens.",
    image: "/images/team/fivi.webp",
  },
  {
    name: "Isyta Athifal Ischaq",
    role: "UI/UX & Creative Director",
    desc: "Merancang estetika visual, tata letak, dan pengalaman antarmuka kreatif agar web ini terasa keren dan nyaman digunakan.",
    image: "/images/team/isyta.webp",
  },
];

function Tentang() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <Logo size="lg" />
      <p className="mt-2 font-display text-xl font-semibold text-brand-red">Melihat Indonesia, Memahami Informasi.</p>
      <div className="article-prose mt-8">
        <h3>Arti nama</h3>
        <p>NUSASCOPE berasal dari kata <em>Nusa</em>, yang merujuk pada Nusantara, dan <em>scope</em>, yang berarti lensa atau alat untuk melihat lebih dekat. Namanya menggambarkan cara kami ingin mengajak pelajar memandang Indonesia: dari peta yang luas, lalu memperbesar ke cerita di setiap daerah.</p>
        
        <h3>Misi dan sasaran</h3>
        <p>Misi NUSASCOPE adalah membuat berita lebih mudah dipahami oleh pelajar SMA, sambil melatih kebiasaan memeriksa sumber dan membedakan fakta dari klaim yang tidak didukung. Kami ingin pelajar tidak hanya tahu apa yang terjadi, tetapi juga mengapa hal itu terjadi dan apa artinya bagi mereka.</p>
        
        <h3>Fitur utama</h3>
        <p>Pengguna dapat menjelajahi isu melalui peta interaktif Indonesia, menyaring isu berdasarkan provinsi, kategori, dan status, lalu membaca artikel yang ditulis dalam paragraf runtut lengkap dengan sumber dan tanggal pengecekan. Setiap isu dilengkapi kuis lima pertanyaan, dan seorang teman eksplorasi berupa maskot satwa endemik menemani perjalanan belajar tanpa mengubah isi fakta.</p>
        
        <h3>Hubungan dengan Indonesia Emas 2045</h3>
        <p>Visi Indonesia Emas 2045 menempatkan kualitas sumber daya manusia sebagai kunci. Pelajar yang terbiasa membaca kritis diharapkan menjadi warga yang mampu berpartisipasi dalam diskusi publik secara sehat. Karena itu, setiap artikel menjelaskan kaitan isu dengan pembangunan jangka panjang bila hubungan itu memang ada, dan menandai ketika hubungannya masih berupa harapan.</p>
        
        {/* ABOUT NUSASCOPE TEAM SECTION */}
        <h3 className="mt-10">ABOUT NUSASCOPE TEAM</h3>
        <p>Platform NUSASCOPE dikembangkan dengan penuh dedikasi oleh tim hebat di bawah naungan NUSASCOPE TEAM. Kenalan dengan orang-orang di balik layar yang mewujudkan proyek ini:</p>
      </div>

      {/* 6 Cards Container */}
      <div className="mt-8 flex gap-6 overflow-x-auto pb-6 pt-4 px-2 snap-x scrollbar-thin">
        {teamMembers.map((member, idx) => (
          <div
            key={idx}
            className="group relative h-80 w-60 flex-shrink-0 snap-center perspective-1000 cursor-pointer transition-transform duration-300 hover:-translate-y-2 hover:scale-105"
          >
            {/* Card Inner Wrapper (360 Flip) */}
            <div className="relative h-full w-full rounded-2xl transform-style-3d animate-flip-360 shadow-soft border border-border bg-card hover:border-blue-500 hover:shadow-[0_0_25px_rgba(59,130,246,0.35)]">
              
              {/* Front Face (Foto Potrait 4:5 & Nama) */}
              <div className="absolute inset-0 flex flex-col items-center justify-between p-6 backface-hidden">
                <div className="flex aspect-[4/5] h-44 w-36 items-center justify-center rounded-xl bg-muted/50 border border-border overflow-hidden">
                  <img src={member.image} alt={member.name} className="h-full w-full object-cover" />
                </div>
                <div className="text-center">
                  <h4 className="font-display text-base font-bold">{member.name}</h4>
                  <p className="text-xs font-semibold text-brand-red">{member.role}</p>
                </div>
              </div>

              {/* Back Face (Detail Deskripsi) */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-card rounded-2xl rotate-y-180 backface-hidden text-center">
                <h4 className="font-display text-base font-bold text-blue-500">{member.name}</h4>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{member.role}</p>
                <p className="mt-3 text-xs text-secondary-foreground leading-relaxed">{member.desc}</p>
              </div>

            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-12 text-2xl font-bold">Teman eksplorasi</h2>
      <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
        {MASCOTS.map((m) => (
          <div key={m.id} className="rounded-2xl border border-border bg-card p-4 text-center shadow-soft transition-all duration-300 hover:-translate-y-2 hover:scale-105 hover:border-blue-500 hover:shadow-[0_0_25px_rgba(59,130,246,0.35)]">
            <img src={m.img} alt={`${m.name}, ${m.animal}`} width={1024} height={1024} loading="lazy" className="mx-auto h-28 w-28 object-contain" />
            <p className="mt-2 font-display text-lg font-bold">{m.name}</p>
            <p className="text-xs font-semibold text-brand-red">{m.animal}</p>
            <p className="mt-1 text-xs text-muted-foreground">{m.personality}</p>
          </div>
        ))}
      </div>
    </div>
  );
}