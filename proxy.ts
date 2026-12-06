import { NextResponse, type NextRequest } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { CourseModel } from "@/models/Course";
import { FacultyModel } from "@/models/Faculty";
import { TopperModel } from "@/models/Topper";

/**
 * Real HTTP 404s for database-backed routes.
 *
 * With Cache Components the page shell streams first, so a notFound() inside a
 * page can only send a "soft" 404 (status 200 + noindex). This check runs before
 * rendering and returns a real 404 for:
 * - /courses/<slug> when no course has that slug
 * - /faculty and /results while there are no faculty or topper records
 * Results are cached for a minute. If the database is slow or unreachable, the last
 * snapshot is used, or with none the request passes through and the page shows its fallback.
 */

const TTL_MS = 60_000;
/** Never hold a request longer than this waiting for the database. */
const LOOKUP_TIMEOUT_MS = 2_000;
type Snapshot = { slugs: Set<string>; hasFaculty: boolean; hasResults: boolean; expires: number };
let snapshot: Snapshot | null = null;

async function load(): Promise<Snapshot> {
  if (snapshot && snapshot.expires > Date.now()) return snapshot;
  await connectToDatabase();
  const [courses, faculty, toppers] = await Promise.all([
    CourseModel.find({}, { slug: 1, _id: 0 }).lean<{ slug: string }[]>(),
    FacultyModel.exists({}),
    TopperModel.exists({}),
  ]);
  snapshot = {
    slugs: new Set(courses.map((c) => c.slug)),
    hasFaculty: Boolean(faculty),
    hasResults: Boolean(toppers),
    expires: Date.now() + TTL_MS,
  };
  return snapshot;
}

function notFound(request: NextRequest) {
  // Rewriting to a path with no route renders app/not-found.tsx with a 404 status.
  return NextResponse.rewrite(new URL("/_not-found-page", request.url), { status: 404 });
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  let data: Snapshot;
  try {
    const pending = load();
    pending.catch(() => {}); // a late failure after the timeout must not go unhandled
    data = await Promise.race([
      pending,
      new Promise<never>((_, reject) => setTimeout(() => reject(new Error("lookup timed out")), LOOKUP_TIMEOUT_MS)),
    ]);
  } catch {
    if (!snapshot) return NextResponse.next();
    data = snapshot; // stale, but better than holding the request
  }

  if (pathname === "/faculty") return data.hasFaculty ? NextResponse.next() : notFound(request);
  if (pathname === "/results") return data.hasResults ? NextResponse.next() : notFound(request);

  const slug = decodeURIComponent(pathname.split("/")[2] ?? "");
  return data.slugs.has(slug) ? NextResponse.next() : notFound(request);
}

export const config = {
  matcher: ["/courses/:slug", "/faculty", "/results"],
};
