import { Suspense } from "react";
import { getContentAvailability, settle } from "@/lib/data";
import { footerNav, mainNav, NO_OPTIONAL_SECTIONS, type Availability } from "@/lib/navigation";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

/**
 * Header and footer with data-driven links. The static shell renders the base
 * links; Faculty and Results are added at request time only when they have records.
 */
async function availability(): Promise<Availability> {
  const a = await settle(getContentAvailability());
  return a ? { faculty: a.faculty, results: a.results } : NO_OPTIONAL_SECTIONS;
}

async function HeaderWithData() {
  return <Navbar links={mainNav(await availability())} />;
}

async function FooterWithData() {
  return <Footer links={footerNav(await availability())} />;
}

export function SiteHeader() {
  return (
    <Suspense fallback={<Navbar links={mainNav(NO_OPTIONAL_SECTIONS)} />}>
      <HeaderWithData />
    </Suspense>
  );
}

export function SiteFooter() {
  return (
    <Suspense fallback={<Footer links={footerNav(NO_OPTIONAL_SECTIONS)} />}>
      <FooterWithData />
    </Suspense>
  );
}
