import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Container className="py-20 sm:py-28">
      <div className="max-w-xl border-t-2 border-ink pt-8">
        <p className="text-sm text-muted tabular-nums">404</p>
        <h1 className="mt-3 text-[2.25rem] sm:text-5xl">This page does not exist</h1>
        <p className="mt-5 text-lg">The link may be old, or the address may have a typing mistake.</p>
        <div className="mt-8 flex gap-6">
          <Link href="/" className="link inline-flex min-h-11 items-center">
            Home
          </Link>
          <Link href="/courses" className="link inline-flex min-h-11 items-center">
            Courses
          </Link>
          <Link href="/contact" className="link inline-flex min-h-11 items-center">
            Contact
          </Link>
        </div>
      </div>
    </Container>
  );
}
