import Link from "next/link";
import { institute } from "@/lib/institute";

/** Shown only when institute.announcement.text is set. */
export function AnnouncementBar() {
  const { text, href } = institute.announcement;
  if (!text) return null;
  return (
    <div className="on-dark bg-ink text-paper">
      <Link href={href} className="link-quiet mx-auto flex min-h-10 max-w-6xl items-center px-4 py-2 text-sm sm:px-6 lg:px-8">
        {text}
      </Link>
    </div>
  );
}
