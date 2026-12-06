import { getCourseBySlug, settle } from "@/lib/data";
import { institute, locationLabel } from "@/lib/institute";
import { OG_SIZE, ogCard } from "@/lib/og";

export const alt = `A course at ${institute.name}, ${locationLabel()}`;
export const size = OG_SIZE;
export const contentType = "image/png";

/** Course share card, referenced from generateMetadata in page.tsx. Course card: the course title and its class and board line. Falls back to a generic card if the database is unreachable. */
export default async function CourseOpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = await settle(getCourseBySlug(slug));
  return ogCard({
    heading: course?.title ?? "Courses for classes 8 to 12, JEE, NEET and GUJCET.",
    detail: course ? `${course.grade} · ${course.board}` : `GSEB and CBSE · ${locationLabel()}`,
  });
}
