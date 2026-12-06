import { whatsappLink } from "@/lib/institute";
import { SocialIcon } from "@/components/ui/SocialIcon";

/** Floating WhatsApp link. Hidden when no WhatsApp number is set in lib/institute.ts. */
export function WhatsAppButton() {
  const href = whatsappLink();
  if (!href) return null;
  return (
    <a
      data-whatsapp-fab
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message us on WhatsApp (opens in a new tab)"
      className="fixed right-4 bottom-5 z-40 flex size-12 items-center justify-center rounded-full bg-ink text-paper transition-colors hover:bg-accent sm:right-6 sm:bottom-6"
    >
      <SocialIcon platform="whatsapp" className="size-6" />
    </a>
  );
}
