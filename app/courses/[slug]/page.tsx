import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { attempt, getCourseBySlug, getFacultyForCourse, getFaqs, getRelatedCourses, settle } from "@/lib/data";
import { institute } from "@/lib/institute";
import { courseJsonLd, pageMetadata } from "@/lib/seo";
import type { Course } from "@/lib/types";
import { formatFee } from "@/lib/utils";
import { CourseList } from "@/components/courses/CourseList";
import { EnquiryFormLoader } from "@/components/forms/EnquiryFormLoader";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Accordion, AccordionItem } from "@/components/ui/Accordion";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { DataUnavailable } from "@/components/ui/DataUnavailable";
import { JsonLd } from "@/components/ui/JsonLd";
import { Photo } from "@/components/ui/Photo";
import { coursePhoto } from "@/lib/images";
import { Skeleton } from "@/components/ui/Skeleton";

export async function generateMetadata({ params }: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const course = await settle(getCourseBySlug(slug));
  if (!course) return { title: "Course" };
  return pageMetadata({
    title: course.title,
    description: `${course.title} at ${institute.name}, ${institute.location.city}. ${course.shortDescription}`,
    path: `/courses/${course.slug}`,
    image: { url: `/courses/${course.slug}/opengraph-image`, alt: `${course.title} at ${institute.name}` },
  });
}

function SubHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="text-[1.9rem] sm:text-[2.5rem]">
      {children}
    </h2>
  );
}

async function CourseFaculty({ course }: { course: Course }) {
  const faculty = await settle(getFacultyForCourse(course));
  if (!faculty?.length) return null;
  return (
    <section aria-labelledby="faculty-heading">
      <SubHeading id="faculty-heading">Teachers</SubHeading>
      <ul className="mt-6 border-t border-line">
        {faculty.map((f) => (
          <li key={f.id} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[14rem_1fr]">
            <p className="font-medium text-ink">{f.name}</p>
            <p className="text-ink-soft">
              {f.subject}. {f.qualification}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

async function CourseFaqs() {
  const faqs = await settle(getFaqs());
  const relevant = faqs?.filter((f) => ["Courses and batches", "Fees", "Enquiries and demo classes"].includes(f.category)).slice(0, 4);
  if (!relevant?.length) return null;
  return (
    <section aria-labelledby="course-faq-heading">
      <SubHeading id="course-faq-heading">Questions</SubHeading>
      <Accordion className="mt-6">
        {relevant.map((f) => (
          <AccordionItem key={f.id} title={f.question}>
            <p>{f.answer}</p>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

async function RelatedCourses({ course }: { course: Course }) {
  const related = await settle(getRelatedCourses(course));
  if (!related?.length) return null;
  return (
    <section aria-labelledby="related-heading" className="mt-24 border-t border-ink/80 pt-12">
      <SubHeading id="related-heading">Related courses</SubHeading>
      <div className="mt-6">
        <CourseList courses={related} />
      </div>
    </section>
  );
}

async function CourseDetail({ params }: { params: PageProps<"/courses/[slug]">["params"] }) {
  const { slug } = await params;
  const result = await attempt(getCourseBySlug(slug));
  // A failed query is not a missing course: show a fallback, not "page not found".
  if (!result.ok) return <CourseUnavailable />;
  const course = result.value;
  if (!course) notFound();

  const facts: [string, string][] = [
    ["Class", course.grade],
    ["Board", course.board],
    ["Subjects", course.subjects.join(", ")],
    ["Duration", course.duration],
    ["Mode", course.mode],
    ["Fee", formatFee(course.fee)],
  ];

  return (
    <>
      <JsonLd data={courseJsonLd(course)} />

      <header className="bg-tint">
        <div className="wrap grid-12 gap-y-10 py-12 sm:py-16 lg:py-20">
          <div className="col-span-12 lg:col-span-7">
            <Breadcrumbs
              items={[
                { name: "Courses", path: "/courses" },
                { name: course.title, path: `/courses/${course.slug}` },
              ]}
            />
            <p className="eyebrow mt-10 text-accent-ink">{course.category === "Foundation" ? "Foundation" : course.category}</p>
            <h1 className="mt-4 text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[1.03] tracking-[-0.03em]">{course.title}</h1>
            <p className="mt-6 max-w-2xl text-lg text-ink-soft sm:text-xl">{course.shortDescription}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#book-demo" className={buttonClasses({ size: "lg" })}>
                Book a free demo
              </a>
              <a href="#syllabus" className={buttonClasses({ variant: "secondary", size: "lg" })}>
                See the syllabus
              </a>
            </div>
          </div>
          <dl className="col-span-12 self-end border-t border-ink/80 lg:col-span-4 lg:col-start-9">
            {facts.map(([term, value]) => (
              <div key={term} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line-strong py-3.5">
                <dt className="text-sm text-muted">{term}</dt>
                <dd className="text-ink tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <Photo photo={coursePhoto[course.category]} priority sizes="100vw" decorative className="aspect-[3/1] w-full lg:aspect-[4/1]" />

      <div className="wrap section-y">
        <div className="grid-12 gap-y-16">
          <div className="col-span-12 min-w-0 space-y-16 lg:col-span-8 lg:space-y-20">
            <section aria-labelledby="about-heading" className="grid gap-8 sm:grid-cols-[1fr_16rem]">
              <div>
                <SubHeading id="about-heading">About the course</SubHeading>
                <p className="mt-5 text-lg">{course.description}</p>
              </div>
              {course.features.length > 0 && (
                <div className="border-t border-ink/80 pt-4">
                  <h3 className="eyebrow font-sans text-muted">Included</h3>
                  <ul className="mt-3">
                    {course.features.map((f) => (
                      <li key={f} className="border-b border-line py-2.5">
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            <section id="syllabus" aria-labelledby="syllabus-heading" className="scroll-mt-24">
              <SubHeading id="syllabus-heading">Syllabus</SubHeading>
              <p className="mt-2 text-muted">Main topics by subject. The full chapter list follows the board or exam syllabus.</p>
              <div className="mt-8 grid gap-x-10 gap-y-10 sm:grid-cols-2">
                {course.syllabus.map((unit) => (
                  <div key={unit.title} className="border-t border-ink/80 pt-4">
                    <h3 className="text-xl sm:text-2xl">{unit.title}</h3>
                    <ul className="mt-3">
                      {unit.topics.map((t) => (
                        <li key={t} className="border-b border-line py-2">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {course.batchTimings.length > 0 && (
              <section aria-labelledby="batches-heading">
                <SubHeading id="batches-heading">Batch timings</SubHeading>
                <table className="mt-6 w-full border-t border-ink/80 text-left">
                  <thead className="sr-only">
                    <tr>
                      <th scope="col">Batch</th>
                      <th scope="col">Days</th>
                      <th scope="col">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {course.batchTimings.map((b) => (
                      <tr key={b.label} className="border-b border-line">
                        <th scope="row" className="py-4 pr-4 font-serif text-lg font-normal text-ink">
                          {b.label}
                        </th>
                        <td className="py-4 pr-4">{b.days}</td>
                        <td className="py-4 text-sm text-muted">{b.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            )}

            <Suspense fallback={null}>
              <CourseFaculty course={course} />
            </Suspense>

            <Suspense fallback={null}>
              <CourseFaqs />
            </Suspense>

            <section id="book-demo" aria-labelledby="enquire-heading" className="on-light scroll-mt-24">
              <SubHeading id="enquire-heading">Book a free demo class</SubHeading>
              <p className="mt-2 max-w-xl">The course is already selected. We will call you back to fix a time.</p>
              <div className="mt-8 border border-line-strong bg-white p-6 sm:p-10">
                <EnquiryFormLoader variant="demo" sourcePage={`/courses/${course.slug}`} defaultCourse={course.title} />
              </div>
            </section>
          </div>

          <aside aria-label="Enquire about this course" className="hidden lg:col-span-3 lg:col-start-10 lg:block">
            <div className="sticky top-28 bg-ink p-7 text-paper/80">
              <p className="eyebrow text-paper/60">Fee</p>
              <p className="mt-2 font-serif text-3xl text-paper tabular-nums">{formatFee(course.fee)}</p>
              <p className="eyebrow mt-6 text-paper/60">Duration</p>
              <p className="mt-2 text-paper">{course.duration}</p>
              <a href="#book-demo" className={buttonClasses({ className: "mt-8 w-full" })}>
                Book a free demo
              </a>
              <p className="mt-4 text-sm">Timings and fee are confirmed at admission.</p>
            </div>
          </aside>
        </div>

        <Suspense fallback={null}>
          <RelatedCourses course={course} />
        </Suspense>
      </div>

      <div data-mobile-demo-bar className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 backdrop-blur-sm lg:hidden">
        <div className="wrap flex items-center justify-between gap-4 py-3">
          <div className="min-w-0">
            <p className="truncate text-sm text-ink">{course.title}</p>
            <p className="text-sm text-muted tabular-nums">{formatFee(course.fee)}</p>
          </div>
          <a href="#book-demo" className={buttonClasses({ size: "sm", className: "shrink-0" })}>
            Book a free demo
          </a>
        </div>
      </div>
    </>
  );
}

/** Shown when the database cannot be reached. The rest of the site keeps working. */
function CourseUnavailable() {
  return (
    <header className="bg-tint">
      <div className="wrap py-12 sm:py-16 lg:py-20">
        <h1 className="text-[2.5rem] sm:text-6xl">Course details</h1>
        <div className="mt-8 max-w-2xl">
          <DataUnavailable what="this course" />
        </div>
        <Link href="/courses" className="link mt-6 inline-flex min-h-11 items-center">
          All courses
        </Link>
      </div>
    </header>
  );
}

/** Same tint header as the loaded page and a full screen of height, so the footer never jumps up into view. */
function CourseSkeleton() {
  return (
    <div role="status" aria-label="Loading course" className="min-h-[100svh]">
      <div className="bg-tint">
        <div className="wrap py-12 sm:py-16 lg:py-20">
          <Skeleton className="h-4 w-48" />
          <Skeleton className="mt-8 h-14 max-w-xl" />
          <Skeleton className="mt-5 h-6 max-w-2xl" />
          <Skeleton className="mt-10 h-12 w-64" />
        </div>
      </div>
      <Container className="py-16">
        <Skeleton className="h-40 max-w-3xl" />
      </Container>
    </div>
  );
}

export default function CoursePage(props: PageProps<"/courses/[slug]">) {
  return (
    <Suspense fallback={<CourseSkeleton />}>
      <CourseDetail params={props.params} />
    </Suspense>
  );
}
