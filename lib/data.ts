/**
 * Data layer. Components call these functions and receive plain, serialisable
 * objects; they never import Mongoose or the models directly.
 *
 * Rendering model (Cache Components):
 * - Every public getter first awaits `connection()`, so database reads never run
 *   during `next build`. Pages prerender a static shell and these sections stream
 *   in at request time inside <Suspense>.
 * - The query itself is wrapped in "use cache" with a short lifetime, so repeat
 *   visits are served from memory instead of hitting MongoDB on every request.
 */
import { cacheLife, cacheTag } from "next/cache";
import { unstable_rethrow } from "next/navigation";
import { connection } from "next/server";
import { connectToDatabase } from "./db";
import { CourseModel, type CourseDoc } from "@/models/Course";
import { FacultyModel, type FacultyDoc } from "@/models/Faculty";
import { TopperModel, type TopperDoc } from "@/models/Topper";
import { TestimonialModel, type TestimonialDoc } from "@/models/Testimonial";
import { FaqModel, type FaqDoc } from "@/models/Faq";
import type {
  ClassLevel,
  Course,
  CourseCategory,
  CourseFilters,
  CourseMode,
  CourseOption,
  CourseSummary,
  Faculty,
  Faq,
  Testimonial,
  Topper,
} from "./types";

type WithId<T> = T & { _id: { toString(): string } };

const toCourse = (d: WithId<CourseDoc>): Course => ({
  id: d._id.toString(),
  slug: d.slug,
  title: d.title,
  category: d.category as CourseCategory,
  grade: d.grade,
  classLevels: d.classLevels as ClassLevel[],
  board: d.board,
  subjects: [...d.subjects],
  shortDescription: d.shortDescription,
  description: d.description,
  syllabus: d.syllabus.map((u) => ({ title: u.title, topics: [...u.topics] })),
  duration: d.duration,
  batchTimings: d.batchTimings.map((b) => ({ label: b.label, days: b.days, time: b.time })),
  mode: d.mode as CourseMode,
  fee: typeof d.fee === "number" ? d.fee : null,
  features: [...d.features],
  isFeatured: Boolean(d.isFeatured),
  order: d.order ?? 0,
});

const toFaculty = (d: WithId<FacultyDoc>): Faculty => ({
  id: d._id.toString(),
  name: d.name,
  subject: d.subject,
  qualification: d.qualification,
  experienceYears: d.experienceYears,
  bio: d.bio,
  initials: d.initials,
  order: d.order ?? 0,
});

const toTopper = (d: WithId<TopperDoc>): Topper => ({
  id: d._id.toString(),
  name: d.name,
  exam: d.exam,
  score: d.score,
  year: d.year,
  course: d.course,
  initials: d.initials,
  quote: d.quote ?? "",
  order: d.order ?? 0,
});

const toTestimonial = (d: WithId<TestimonialDoc>): Testimonial => ({
  id: d._id.toString(),
  name: d.name,
  role: d.role as Testimonial["role"],
  course: d.course,
  text: d.text,
  rating: d.rating,
});

const toFaq = (d: WithId<FaqDoc>): Faq => ({
  id: d._id.toString(),
  question: d.question,
  answer: d.answer,
  category: d.category,
  order: d.order ?? 0,
});

function toSummary(c: Course): CourseSummary {
  return {
    id: c.id,
    slug: c.slug,
    title: c.title,
    category: c.category,
    grade: c.grade,
    board: c.board,
    shortDescription: c.shortDescription,
    duration: c.duration,
    mode: c.mode,
    fee: c.fee,
    classLevels: c.classLevels,
  };
}

/* ---------- cached queries (request time only) ---------- */

async function queryCourses(): Promise<Course[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("courses");
  await connectToDatabase();
  const docs = await CourseModel.find().sort({ order: 1 }).lean<WithId<CourseDoc>[]>();
  return docs.map(toCourse);
}

async function queryFaculty(): Promise<Faculty[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("faculty");
  await connectToDatabase();
  const docs = await FacultyModel.find().sort({ order: 1 }).lean<WithId<FacultyDoc>[]>();
  return docs.map(toFaculty);
}

async function queryToppers(): Promise<Topper[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("toppers");
  await connectToDatabase();
  const docs = await TopperModel.find().sort({ year: -1, order: 1 }).lean<WithId<TopperDoc>[]>();
  return docs.map(toTopper);
}

async function queryTestimonials(): Promise<Testimonial[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("testimonials");
  await connectToDatabase();
  const docs = await TestimonialModel.find().sort({ createdAt: 1 }).lean<WithId<TestimonialDoc>[]>();
  return docs.map(toTestimonial);
}

async function queryFaqs(): Promise<Faq[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("faqs");
  await connectToDatabase();
  const docs = await FaqModel.find().sort({ category: 1, order: 1 }).lean<WithId<FaqDoc>[]>();
  return docs.map(toFaq);
}

async function queryAvailability() {
  "use cache";
  cacheLife("minutes");
  cacheTag("faculty", "toppers", "testimonials");
  await connectToDatabase();
  const [faculty, toppers, testimonials] = await Promise.all([
    FacultyModel.exists({}),
    TopperModel.exists({}),
    TestimonialModel.exists({}),
  ]);
  return { faculty: Boolean(faculty), results: Boolean(toppers), testimonials: Boolean(testimonials) };
}

/* ---------- public API ---------- */

function matchesFilters(c: Course, f: CourseFilters) {
  if (f.category && c.category !== f.category) return false;
  if (f.mode && c.mode !== f.mode) return false;
  if (f.classLevel && !c.classLevels.includes(f.classLevel as ClassLevel)) return false;
  if (f.q) {
    const q = f.q.toLowerCase();
    const haystack = [c.title, c.category, c.grade, c.board, c.shortDescription, ...c.subjects].join(" ").toLowerCase();
    if (!q.split(/\s+/).every((word) => haystack.includes(word))) return false;
  }
  return true;
}

export async function getCourses(filters: CourseFilters = {}): Promise<CourseSummary[]> {
  await connection();
  const all = await queryCourses();
  return all.filter((c) => matchesFilters(c, filters)).map(toSummary);
}

export async function getCourseBySlug(slug: string): Promise<Course | null> {
  await connection();
  return (await queryCourses()).find((c) => c.slug === slug) ?? null;
}

export async function getCourseSlugs(): Promise<string[]> {
  await connection();
  return (await queryCourses()).map((c) => c.slug);
}

/** Courses for the enquiry form's dropdown. */
export async function getCourseOptions(): Promise<CourseOption[]> {
  await connection();
  return (await queryCourses()).map((c) => ({ slug: c.slug, title: c.title }));
}

/** Same category first, then featured courses, excluding the current one. */
export async function getRelatedCourses(course: Course, limit = 3): Promise<CourseSummary[]> {
  await connection();
  const others = (await queryCourses()).filter((c) => c.slug !== course.slug);
  const ranked = [
    ...others.filter((c) => c.category === course.category),
    ...others.filter((c) => c.category !== course.category && c.isFeatured),
    ...others.filter((c) => c.category !== course.category && !c.isFeatured),
  ];
  return ranked.slice(0, limit).map(toSummary);
}

/** Fee overview for the admissions page, grouped by category. */
export async function getFeeOverview() {
  await connection();
  return (await queryCourses()).map((c) => ({
    slug: c.slug,
    title: c.title,
    category: c.category,
    duration: c.duration,
    mode: c.mode,
    fee: c.fee,
  }));
}

export async function getFaculty(): Promise<Faculty[]> {
  await connection();
  return queryFaculty();
}

/** Faculty who teach any of the course's subjects. */
export async function getFacultyForCourse(course: Course): Promise<Faculty[]> {
  await connection();
  return (await queryFaculty()).filter((f) => course.subjects.includes(f.subject));
}

export async function getToppers(): Promise<Topper[]> {
  await connection();
  return queryToppers();
}

export async function getTestimonials(): Promise<Testimonial[]> {
  await connection();
  return queryTestimonials();
}

export async function getFaqs(category?: string): Promise<Faq[]> {
  await connection();
  const all = await queryFaqs();
  return category ? all.filter((f) => f.category === category) : all;
}

export type ContentAvailability = Awaited<ReturnType<typeof queryAvailability>>;

/**
 * Which optional, data-driven sections have real records. Sections, nav links,
 * footer links and sitemap entries for empty collections are hidden.
 */
export async function getContentAvailability(): Promise<ContentAvailability> {
  await connection();
  return queryAvailability();
}

/**
 * Resolves to null instead of throwing, so one failing section (for example when
 * the database is unreachable) renders a friendly fallback, not an error page.
 */
/** Like settle(), but tells a failed query apart from an empty result (for example a course that does not exist). */
export async function attempt<T>(promise: Promise<T>): Promise<{ ok: true; value: T } | { ok: false }> {
  try {
    return { ok: true, value: await promise };
  } catch (error) {
    // Let Next.js handle its own signals (prerender bail-outs, notFound, redirects).
    unstable_rethrow(error);
    console.error("[data] query failed:", error instanceof Error ? error.message : "unknown error");
    return { ok: false };
  }
}

/** Resolves to null when the query fails, so a section can render a small fallback instead of an error page. */
export async function settle<T>(promise: Promise<T>): Promise<T | null> {
  const result = await attempt(promise);
  return result.ok ? result.value : null;
}
