import type { Metadata } from "next";
import { institute } from "@/lib/institute";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Terms",
  description: `Terms of use for the ${institute.name} website: using the site, sending an enquiry and how course information is kept up to date. Sample terms for a demo website.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms"
      path="/terms"
      sections={[
        { heading: "About this website", body: "This website gives general information about courses. Course details, timings and fees are confirmed at admission." },
        { heading: "Enquiries", body: "Sending an enquiry does not reserve a seat or create any obligation for you or for the institute." },
        { heading: "Changes", body: "Information on this website may change without notice." },
      ]}
    />
  );
}
