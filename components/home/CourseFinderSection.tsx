import { Suspense } from "react";
import { getCourses, settle } from "@/lib/data";
import { DataUnavailable } from "@/components/ui/DataUnavailable";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RowsSkeleton } from "@/components/ui/Skeleton";
import { CourseFinder } from "./CourseFinder";

async function Finder() {
  const courses = await settle(getCourses());
  if (!courses) return <DataUnavailable what="the course list" />;
  return <CourseFinder courses={courses} />;
}

export function CourseFinderSection() {
  return (
    <Section labelledBy="finder-heading">
      <SectionHeading
        id="finder-heading"
        label="Find your course"
        title="Which course fits the student?"
        intro="Choose the class or the exam. Every school course covers both GSEB and CBSE."
        className="mb-12 lg:mb-16"
      />
      <Suspense fallback={<RowsSkeleton rows={4} />}>
        <Finder />
      </Suspense>
    </Section>
  );
}
