import { Suspense } from "react";
import { getCourseOptions, settle } from "@/lib/data";
import type { EnquiryVariant } from "@/lib/validation";
import { Skeleton } from "@/components/ui/Skeleton";
import { EnquiryForm } from "./EnquiryForm";

type Props = { variant: EnquiryVariant; sourcePage: string; defaultCourse?: string };

async function WithCourses(props: Props) {
  // If the database is unreachable the form still works, with only the "not sure" option.
  const courses = (await settle(getCourseOptions())) ?? [];
  return <EnquiryForm {...props} courses={courses} />;
}

function FormSkeleton({ variant }: { variant: EnquiryVariant }) {
  const fields = variant === "contact" ? 4 : 6;
  return (
    <div role="status" aria-label="Loading form">
      <div className="grid gap-5 sm:grid-cols-2">
        {Array.from({ length: fields }, (_, i) => (
          <Skeleton key={i} className="h-[4.6rem]" />
        ))}
        <Skeleton className="h-28 sm:col-span-2" />
      </div>
      <Skeleton className="mt-6 h-12 w-56" />
    </div>
  );
}

/** The enquiry form with the course dropdown filled from the database. */
export function EnquiryFormLoader(props: Props) {
  return (
    <Suspense fallback={<FormSkeleton variant={props.variant} />}>
      <WithCourses {...props} />
    </Suspense>
  );
}
