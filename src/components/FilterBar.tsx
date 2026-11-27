import { Search, RotateCcw } from "lucide-react";
import provinces from "@/data/provinces.json";
import { CATEGORY_LABEL, STATUS_LABEL, type Category, type Status } from "@/data/types";
import { EMPTY_FILTERS, type Filters } from "@/lib/filters";

export const PROVINCE_NAMES = provinces.provinces.map((p) => p.name).sort((a, b) => a.localeCompare(b, "id"));

const selectCls =
  "h-11 w-full rounded-xl border border-input bg-card px-3 text-sm font-medium text-foreground focus:outline-2 focus:outline-ring";

export function FilterBar({ value, onChange }: { value: Filters; onChange: (f: Filters) => void }) {
  return (
    <div className="grid gap-3 rounded-2xl border border-border bg-card/80 p-4 shadow-soft backdrop-blur sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_auto]">
      <label className="relative block">
        <span className="sr-only">Cari kata kunci</span>
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={value.q}
          onChange={(e) => onChange({ ...value, q: e.target.value })}
          placeholder="Cari isu, misalnya: gempa, gambut…"
          className={`${selectCls} pl-9`}
        />
      </label>
      <label>
        <span className="sr-only">Provinsi</span>
        <select className={selectCls} value={value.province ?? ""} onChange={(e) => onChange({ ...value, province: e.target.value || null })}>
          <option value="">Semua provinsi</option>
          {PROVINCE_NAMES.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
      </label>
      <label>
        <span className="sr-only">Kategori</span>
        <select className={selectCls} value={value.category ?? ""} onChange={(e) => onChange({ ...value, category: (e.target.value || null) as Category | null })}>
          <option value="">Semua kategori</option>
          {Object.entries(CATEGORY_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </label>
      <label>
        <span className="sr-only">Status</span>
        <select className={selectCls} value={value.status ?? ""} onChange={(e) => onChange({ ...value, status: (e.target.value || null) as Status | null })}>
          <option value="">Semua status</option>
          {Object.entries(STATUS_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </label>
      <button
        type="button"
        onClick={() => onChange(EMPTY_FILTERS)}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-input px-4 text-sm font-semibold hover:bg-muted"
      >
        <RotateCcw className="h-4 w-4" /> Reset
      </button>
    </div>
  );
}
