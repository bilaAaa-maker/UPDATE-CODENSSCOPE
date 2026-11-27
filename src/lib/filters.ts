import type { Category, Issue, Status } from "@/data/types";

export interface Filters {
  province: string | null;
  category: Category | null;
  status: Status | null;
  q: string;
}

export const EMPTY_FILTERS: Filters = { province: null, category: null, status: null, q: "" };

export function filterIssues(issues: Issue[], f: Filters): Issue[] {
  const q = f.q.trim().toLowerCase();
  return issues.filter((i) => {
    if (f.province && !i.provinces.includes(f.province)) return false;
    if (f.category && i.category !== f.category) return false;
    if (f.status && i.status !== f.status) return false;
    if (q) {
      const hay = [i.headline, i.summary, i.locationLabel, ...i.provinces, ...i.article].join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function scoreQuiz(answers: (number | null)[], correct: number[]): number {
  return correct.reduce((s, c, idx) => (answers[idx] === c ? s + 1 : s), 0);
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}
