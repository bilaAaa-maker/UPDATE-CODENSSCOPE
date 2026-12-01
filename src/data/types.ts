export type Category =
  | "bencana"
  | "lingkungan"
  | "ekonomi"
  | "kesehatan"
  | "kebijakan"
  | "kebijakan publik"
  | "infrastruktur"
  | "sosial"
  | "pendidikan";

export type Status = "arsip" | "aktual" | "diperbarui" | "belum-diverifikasi" | "aktif";

export type SourceKind =
  | "media"
  | "ensiklopedia"
  | "lembaga resmi"
  | "regulasi"
  | "lembaga riset"
  | "riset"
  | "organisasi sipil";

export interface Source {
  name: string;
  url: string;
  kind?: SourceKind;
  note?: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface IssueImage {
  url: string;
  source?: string;
  caption?: string;
}

export interface Issue {
  id: string;
  headline: string;
  summary: string;
  category: Category;
  provinces: string[];
  locationLabel: string;
  coords: [number, number];
  eventDate: string;
  publishedAt: string;
  lastChecked: string;
  status: Status;
  verificationNote: string;
  article: string[];
  emas2045: string;
  sources: Source[];
  quiz: QuizQuestion[];
  images?: IssueImage[];
}

export const CATEGORY_LABEL: Record<Category, string> = {
  lingkungan: "Lingkungan & Iklim",
  bencana: "Bencana Alam",
  pendidikan: "Pendidikan",
  ekonomi: "Ekonomi & Pekerjaan",
  kesehatan: "Kesehatan Publik",
  kebijakan: "Kebijakan Publik",
  "kebijakan publik": "Kebijakan Publik",
  infrastruktur: "Infrastruktur & Pembangunan",
  sosial: "Isu Sosial",
};

export const STATUS_LABEL: Record<Status, string> = {
  aktual: "Aktual",
  diperbarui: "Diperbarui",
  arsip: "Arsip",
  "belum-diverifikasi": "Belum diverifikasi",
  aktif: "Aktif",
};

export const STATUS_HELP: Record<Status, string> = {
  aktual: "Peristiwa baru dan informasinya sudah dicek ke sumber.",
  diperbarui: "Isu lama yang punya perkembangan baru dan sudah dicek ulang.",
  arsip: "Peristiwa yang sudah lewat. Dipakai sebagai bahan belajar, bukan berita terkini.",
  "belum-diverifikasi": "Informasi awal yang belum bisa dipastikan kebenarannya.",
  aktif: "Isu atau kejadian yang sedang berlangsung saat ini.",
};