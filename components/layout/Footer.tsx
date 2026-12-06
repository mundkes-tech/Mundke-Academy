import Link from "next/link";
import { cacheLife } from "next/cache";
import { institute, locationLabel, phoneHref, whatsappLink } from "@/lib/institute";
import { BOOK_DEMO_HREF, type NavLink } from "@/lib/navigation";
import { buttonClasses } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Logo } from "./Logo";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="eyebrow font-sans text-paper/60">{title}</h2>
      <div className="mt-5">{children}</div>
    </div>
  );
}

export function Footer({ links }: { links: NavLink[] }) {
  const tel = phoneHref();
  const wa = whatsappLink();
  return (
    <footer className="on-dark overflow-hidden bg-ink text-paper/75">
      <div className="wrap pt-20 sm:pt-24">
        <div className="grid-12 gap-y-12">
          <div className="col-span-12 lg:col-span-4">
            <Logo dark />
            <p className="mt-6 max-w-sm leading-relaxed">{institute.description}</p>
            <Link href={BOOK_DEMO_HREF} className={buttonClasses({ className: "mt-8" })}>
              Book a free demo
            </Link>
          </div>

          <nav aria-label="Footer" className="col-span-12 sm:col-span-6 lg:col-span-4 lg:col-start-6">
            <Column title="Pages">
              <ul className="grid grid-cols-2 gap-x-8">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link-quiet inline-flex min-h-11 min-w-11 items-center text-paper/85 hover:text-paper">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Column>
          </nav>

          <div className="col-span-12 sm:col-span-6 lg:col-span-3">
            <Column title="Contact">
              <address className="space-y-1 not-italic">
                <p className="font-serif text-xl text-paper">{locationLabel()}</p>
                <p className="pb-2 text-sm">{institute.visitNote}</p>
                {tel && (
                  <a href={tel} className="link-quiet flex min-h-11 items-center text-paper/85 hover:text-paper">
                    {institute.phone}
                  </a>
                )}
                {institute.email && (
                  <a href={`mailto:${institute.email}`} className="link-quiet flex min-h-11 items-center break-all text-paper/85 hover:text-paper">
                    {institute.email}
                  </a>
                )}
                {wa && (
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="link-quiet flex min-h-11 items-center text-paper/85 hover:text-paper">
                    WhatsApp
                  </a>
                )}
                {institute.hours.map((h) => (
                  <p key={h.days} className="text-sm">
                    {h.days}: {h.time}
                  </p>
                ))}
              </address>
              {institute.social.length > 0 && (
                <ul className="mt-4 flex gap-1" aria-label="Social media">
                  {institute.social.map((s) => (
                    <li key={s.platform}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${s.label} (opens in a new tab)`}
                        className="flex size-11 items-center justify-center text-paper/80 hover:text-paper"
                      >
                        <SocialIcon platform={s.platform} className="size-5" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </Column>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-paper/15 pt-6 text-sm sm:flex-row sm:justify-between">
          <p>
            © <CopyrightYear /> {institute.name}, {locationLabel()}
          </p>
          {/* Demo notice: remove by setting institute.demoNotice to "". */}
          {institute.demoNotice && <p>{institute.demoNotice}</p>}
        </div>
      </div>

      {/* Decorative wordmark, drawn as SVG so it scales with the width and is not read or contrast-checked as text. */}
      <svg aria-hidden focusable="false" viewBox="0 0 1000 118" className="mt-10 block w-full select-none">
        <text
          x="500"
          y="150"
          textAnchor="middle"
          textLength="960"
          lengthAdjust="spacingAndGlyphs"
          className="fill-paper/[0.06] font-serif"
          fontSize="188"
        >
          {institute.name}
        </text>
      </svg>
    </footer>
  );
}
