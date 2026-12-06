"use client";

import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Container className="py-20 sm:py-28">
      <div className="max-w-xl border-t-2 border-ink pt-8">
        <p className="text-sm text-muted">Error</p>
        <h1 className="mt-3 text-[2.25rem] sm:text-5xl">Something went wrong</h1>
        <p className="mt-5 text-lg">The page could not be loaded. Please try again in a moment.</p>
        <div className="mt-8 flex items-center gap-6">
          <button type="button" onClick={() => reset()} className={buttonClasses()}>
            Try again
          </button>
          <Link href="/" className="link inline-flex min-h-11 items-center">
            Home
          </Link>
        </div>
      </div>
    </Container>
  );
}
