import { describe, expect, it } from "vitest";
import { ISSUES } from "@/data/issues";
import { EMPTY_FILTERS, filterIssues, scoreQuiz } from "@/lib/filters";

describe("NUSASCOPE content rules", () => {
  it("every issue has exactly five quiz questions with a valid answer", () => {
    for (const i of ISSUES) {
      expect(i.quiz).toHaveLength(5);
      for (const q of i.quiz) expect(q.options[q.correct]).toBeDefined();
    }
  });
  it("articles have no bullet-point lines", () => {
    for (const i of ISSUES) for (const p of i.article) expect(p.trim()).not.toMatch(/^([-•*]|\d+\.)\s/);
  });
  it("province filter narrows results", () => {
    const r = filterIssues(ISSUES, { ...EMPTY_FILTERS, province: "Jawa Barat" });
    expect(r.map((i) => i.id)).toEqual(["gempa-cianjur-2022"]);
  });
  it("keyword search matches article text", () => {
    expect(filterIssues(ISSUES, { ...EMPTY_FILTERS, q: "likuefaksi" }).map((i) => i.id)).toContain("gempa-tsunami-palu-2018");
  });
  it("quiz score counts each question once", () => {
    expect(scoreQuiz([0, 1, 1, 0, 2], [0, 1, 0, 0, 1])).toBe(3);
  });
});
