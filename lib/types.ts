/**
 * Plain, serialisable shapes returned by the data layer (lib/data.ts).
 * Components depend on these types only, never on Mongoose documents.
 */

export const COURSE_CATEGORIES = ["School", "JEE", "NEET", "GUJCET", "Foundation"] as const;
export type CourseCategory = (typeof COURSE_CATEGORIES)[number];

export const COURSE_MODES = ["Offline", "Online", "Hybrid"] as const;
export type CourseMode = (typeof COURSE_MODES)[number];

/** Class levels used for filtering. A course can serve several levels. */
export const CLASS_LEVELS = ["8", "9", "10", "11", "12"] as const;
export type ClassLevel = (typeof CLASS_LEVELS)[number];

export function classLevelLabel(level: ClassLevel) {
  return `Class ${level}`;
}

type SyllabusUnit = { title: string; topics: string[] };
export type BatchTiming = { label: string; days: string; time: string };

export type Course = {
  id: string;
  slug: string;
  title: string;
  category: CourseCategory;
  grade: string;
  classLevels: ClassLevel[];
  board: string;
  subjects: string[];
  shortDescription: string;
  description: string;
  syllabus: SyllabusUnit[];
  duration: string;
  batchTimings: BatchTiming[];
  mode: CourseMode;
  /** Whole rupees. null means "Fee on request". */
  fee: number | null;
  features: string[];
  isFeatured: boolean;
  order: number;
};

export type CourseSummary = Pick<
  Course,
  | "id"
  | "slug"
  | "title"
  | "category"
  | "grade"
  | "board"
  | "shortDescription"
  | "duration"
  | "mode"
  | "fee"
  | "classLevels"
>;

export type CourseOption = { slug: string; title: string };

export type Faculty = {
  id: string;
  name: string;
  subject: string;
  qualification: string;
  experienceYears: number;
  bio: string;
  initials: string;
  order: number;
};

export type Topper = {
  id: string;
  name: string;
  exam: string;
  score: string;
  year: number;
  course: string;
  initials: string;
  quote: string;
  order: number;
};

export const TESTIMONIAL_ROLES = ["Student", "Parent"] as const;
export type Testimonial = {
  id: string;
  name: string;
  role: (typeof TESTIMONIAL_ROLES)[number];
  course: string;
  text: string;
  rating: number;
};

export type Faq = {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
};

export type CourseFilters = {
  category?: string;
  classLevel?: string;
  mode?: string;
  q?: string;
};
