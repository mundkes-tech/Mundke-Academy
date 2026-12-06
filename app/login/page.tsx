import type { Metadata } from "next";
import Link from "next/link";
import { institute } from "@/lib/institute";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Login",
    description: `The ${institute.name} portal for students, parents and teachers is not available yet. For courses, free demo classes or admissions, call or message the institute.`,
    path: "/login",
  }),
  robots: { index: false, follow: false },
};

/** Placeholder until the ERP adds student, parent, teacher and admin logins. */
export default function LoginPage() {
  return (
    <Container className="py-20 sm:py-28">
      <div className="max-w-xl border-t-2 border-ink pt-8">
        <p className="text-sm text-muted">Student and parent portal</p>
        <h1 className="mt-3 text-[2.25rem] sm:text-5xl">Coming soon</h1>
        <p className="mt-5 text-lg">
          Students and parents will be able to sign in here to see attendance, test marks and notices. Until then, please
          contact the institute directly.
        </p>
        <div className="mt-8 flex gap-6">
          <Link href="/" className="link inline-flex min-h-11 items-center">
            Back to home
          </Link>
          <Link href="/contact" className="link inline-flex min-h-11 items-center">
            Contact
          </Link>
        </div>
      </div>
    </Container>
  );
}
