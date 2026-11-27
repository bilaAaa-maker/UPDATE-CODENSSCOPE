export type Category =
  | "lingkungan"
  | "bencana"
  | "pendidikan"
  | "ekonomi"
  | "kesehatan"
  | "kebijakan"
  | "infrastruktur"
  | "sosial";

export type Status = "aktual" | "diperbarui" | "arsip" | "belum-diverifikasi";

export interface Source {
  name: string;
  url: string;

  kind: "ensiklopedia" | "lembaga resmi" | "media" | "regulasi";
  note?: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface Issue {
  id: string;
  headline: string;
  summary: string;
 
  article: string[];
  emas2045: string;
  category: Category;
  provinces: string[];
  locationLabel: string;
  coords: [number, number]; 
  eventDate: string; 
  publishedAt: string;
  lastChecked: string;
  status: Status;
  verificationNote: string;
  sources: Source[];
  quiz: QuizQuestion[];
}

export const CATEGORY_LABEL: Record<Category, string> = {
  lingkungan: "Lingkungan & Iklim",
  bencana: "Bencana Alam",
  pendidikan: "Pendidikan",
  ekonomi: "Ekonomi & Pekerjaan",
  kesehatan: "Kesehatan Publik",
  kebijakan: "Kebijakan Publik",
  infrastruktur: "Infrastruktur & Pembangunan",
  sosial: "Isu Sosial",
};

export const STATUS_LABEL: Record<Status, string> = {
  aktual: "Aktual",
  diperbarui: "Diperbarui",
  arsip: "Arsip",
  "belum-diverifikasi": "Belum diverifikasi",
};

export const STATUS_HELP: Record<Status, string> = {
  aktual: "Peristiwa baru dan informasinya sudah dicek ke sumber.",
  diperbarui: "Isu lama yang punya perkembangan baru dan sudah dicek ulang.",
  arsip: "Peristiwa yang sudah lewat. Dipakai sebagai bahan belajar, bukan berita terkini.",
  "belum-diverifikasi": "Informasi awal yang belum bisa dipastikan kebenarannya.",
};
