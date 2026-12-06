import type { CourseSummary } from "./types";

/** The big typographic mark on a course tile: the exam name, or the class number(s). */
export function courseMark(c: Pick<CourseSummary, "category" | "classLevels">) {
  if (c.category === "JEE" || c.category === "NEET" || c.category === "GUJCET") return c.category;
  const levels = c.classLevels;
  if (!levels.length) return c.category;
  return levels.length === 1 ? levels[0] : `${levels[0]}–${levels[levels.length - 1]}`;
}
