import { ContactLines } from "@/components/forms/ContactLines";
import { EnquiryFormLoader } from "@/components/forms/EnquiryFormLoader";
import { Section } from "@/components/ui/Section";

/** Closing band: headline and contact details on the left, the demo form in a white panel on the right. */
export function DemoCta() {
  return (
    <Section id="book-demo" tone="tint" labelledBy="demo-heading" className="scroll-mt-20">
      <div className="grid-12 gap-y-12">
        <div className="col-span-12 lg:col-span-5">
          <p className="eyebrow text-accent-ink">Free demo class</p>
          <h2 id="demo-heading" className="mt-4 text-[2.25rem] sm:text-[3rem] lg:text-[3.75rem]">
            Book a <span className="mark-underline">free demo</span> class
          </h2>
          <p className="mt-6 max-w-md text-lg text-ink-soft">
            Tell us the student&apos;s class and the course you are interested in. We will call you back to fix a time for a demo
            class with a batch.
          </p>
          <ContactLines className="mt-10 max-w-md border-t border-ink/80" />
        </div>
        <div className="on-light col-span-12 lg:col-span-7">
          <div className="border border-line-strong bg-white p-6 sm:p-10">
            <EnquiryFormLoader variant="demo" sourcePage="/" />
          </div>
        </div>
      </div>
    </Section>
  );
}
