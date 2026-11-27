import { createFileRoute } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";
import { MASCOTS } from "@/lib/mascot";

export const Route = createFileRoute("/tentang")({
  head: () => ({
    meta: [
      { title: "Tentang NUSASCOPE" },
      { name: "description", content: "Arti nama, misi, dan tujuan pendidikan NUSASCOPE sebagai platform literasi berita untuk pelajar SMA Indonesia." },
      { property: "og:title", content: "Tentang NUSASCOPE" },
      { property: "og:description", content: "Melihat Indonesia, Memahami Informasi." },
    ],
  }),
  component: Tentang,
});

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
      </div>
      <h2 className="mt-12 text-2xl font-bold">Teman eksplorasi</h2>
      <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
        {MASCOTS.map((m) => (
          <div key={m.id} className="rounded-2xl border border-border bg-card p-4 text-center shadow-soft">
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
