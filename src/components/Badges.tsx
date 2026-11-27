import { CATEGORY_LABEL, STATUS_HELP, STATUS_LABEL, type Category, type Status } from "@/data/types";

export const CATEGORY_BG: Record<Category, string> = {
  lingkungan: "bg-cat-lingkungan",
  bencana: "bg-cat-bencana",
  pendidikan: "bg-cat-pendidikan",
  ekonomi: "bg-cat-ekonomi",
  kesehatan: "bg-cat-kesehatan",
  kebijakan: "bg-cat-kebijakan",
  infrastruktur: "bg-cat-infrastruktur",
  sosial: "bg-cat-sosial",
};

export const CATEGORY_FILL: Record<Category, string> = {
  lingkungan: "fill-cat-lingkungan",
  bencana: "fill-cat-bencana",
  pendidikan: "fill-cat-pendidikan",
  ekonomi: "fill-cat-ekonomi",
  kesehatan: "fill-cat-kesehatan",
  kebijakan: "fill-cat-kebijakan",
  infrastruktur: "fill-cat-infrastruktur",
  sosial: "fill-cat-sosial",
};

export function CategoryBadge({ c }: { c: Category }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold text-accent-foreground ${CATEGORY_BG[c]}`}>
      {CATEGORY_LABEL[c]}
    </span>
  );
}

const STATUS_STYLE: Record<Status, string> = {
  aktual: "bg-success text-accent-foreground",
  diperbarui: "bg-sky text-navy",
  arsip: "bg-mist text-navy",
  "belum-diverifikasi": "bg-sunny text-navy",
};

export function StatusBadge({ s }: { s: Status }) {
  return (
    <span title={STATUS_HELP[s]} className={`inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLE[s]}`}>
      {STATUS_LABEL[s]}
    </span>
  );
}
