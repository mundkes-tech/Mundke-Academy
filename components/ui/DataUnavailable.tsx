import { institute, phoneHref } from "@/lib/institute";

/** Shown in place of a database-backed section when the database cannot be reached. */
export function DataUnavailable({ what = "this section" }: { what?: string }) {
  const tel = phoneHref();
  return (
    <p className="border-l-2 border-accent py-1 pl-4 text-ink-soft">
      We could not load {what} just now. Please refresh the page in a moment
      {tel ? (
        <>
          {" "}
          or call{" "}
          <a className="link" href={tel}>
            {institute.phone}
          </a>
        </>
      ) : null}
      .
    </p>
  );
}
