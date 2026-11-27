import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ISSUES } from "@/data/issues";
import { CATEGORY_LABEL, type Category } from "@/data/types";
import { EMPTY_FILTERS, filterIssues, type Filters } from "@/lib/filters";
import { FilterBar } from "@/components/FilterBar";
import { IssueCard } from "@/components/IssueCard";
import { CATEGORY_BG } from "@/components/Badges";

export const Route = createFileRoute("/jelajah")({
  head: () => ({
    meta: [
      { title: "Jelajah Isu — NUSASCOPE" },
      { name: "description", content: "Direktori isu Indonesia yang dijelaskan dengan bahasa sederhana, lengkap dengan status verifikasi dan sumber." },
      { property: "og:title", content: "Jelajah Isu — NUSASCOPE" },
      { property: "og:description", content: "Cari dan saring isu berdasarkan provinsi, kategori, dan status." },
    ],
  }),
  component: Jelajah,
});

function Jelajah() {
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const results = useMemo(() => filterIssues(ISSUES, filters), [filters]);
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-4xl font-black md:text-5xl">Jelajah Isu</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Semua isu di sini adalah peristiwa yang sudah lewat dan dipakai sebagai bahan belajar. Perhatikan tanggal dan status di setiap kartu.
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        {(Object.keys(CATEGORY_LABEL) as Category[]).map((c) => {
          const active = filters.category === c;
          return (
            <button
              key={c}
              onClick={() => setFilters({ ...filters, category: active ? null : c })}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${active ? `${CATEGORY_BG[c]} border-transparent text-accent-foreground` : "border-border bg-card hover:bg-muted"}`}
            >
              {CATEGORY_LABEL[c]}
            </button>
          );
        })}
      </div>
      <div className="mt-4"><FilterBar value={filters} onChange={setFilters} /></div>
      <p className="mt-6 text-sm text-muted-foreground">{results.length} isu ditemukan</p>
      {results.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-border bg-card p-10 text-center">
          <p className="font-display text-xl font-bold">Tidak ada isu yang cocok</p>
          <p className="mt-1 text-sm text-muted-foreground">Kategori ini belum punya konten demonstrasi. Coba filter lain.</p>
        </div>
      ) : (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((i) => <IssueCard key={i.id} issue={i} />)}
        </div>
      )}
    </div>
  );
}
