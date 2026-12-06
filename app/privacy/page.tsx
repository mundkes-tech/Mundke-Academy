import type { Metadata } from "next";
import { institute } from "@/lib/institute";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Privacy",
  description: `How ${institute.name} uses the name, phone number and other details you share through the enquiry forms on this website. Sample policy for a demo website.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy"
      path="/privacy"
      sections={[
        { heading: "What we collect", body: "The details you enter in an enquiry form: name, phone number, email if given, the student's class, the course of interest and your message." },
        { heading: "How we use it", body: `${institute.name} uses these details only to reply to your enquiry and to arrange a demo class or admission. They are not sold or shared for marketing.` },
        { heading: "Your choices", body: "You can ask us to correct or delete your details at any time by contacting us." },
      ]}
    />
  );
}
