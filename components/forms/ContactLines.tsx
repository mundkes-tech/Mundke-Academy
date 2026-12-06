import { institute, locationLabel, phoneHref, whatsappLink } from "@/lib/institute";

/** Location and any contact details that are set. Empty values are skipped. */
export function ContactLines({ className }: { className?: string }) {
  const tel = phoneHref();
  const wa = whatsappLink();
  return (
    <dl className={className}>
      <div className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line py-3">
        <dt className="text-sm text-muted">Location</dt>
        <dd className="text-ink">
          {locationLabel()}
          <span className="mt-1 block text-sm text-ink-soft">{institute.visitNote}</span>
        </dd>
      </div>
      {tel && (
        <div className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line py-3">
          <dt className="text-sm text-muted">Phone</dt>
          <dd>
            <a href={tel} className="link">
              {institute.phone}
            </a>
          </dd>
        </div>
      )}
      {wa && (
        <div className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line py-3">
          <dt className="text-sm text-muted">WhatsApp</dt>
          <dd>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="link">
              Send a message
            </a>
          </dd>
        </div>
      )}
      {institute.email && (
        <div className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line py-3">
          <dt className="text-sm text-muted">Email</dt>
          <dd className="break-all">
            <a href={`mailto:${institute.email}`} className="link">
              {institute.email}
            </a>
          </dd>
        </div>
      )}
      {institute.hours.map((h) => (
        <div key={h.days} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line py-3">
          <dt className="text-sm text-muted">{h.days}</dt>
          <dd className="text-ink tabular-nums">{h.time}</dd>
        </div>
      ))}
    </dl>
  );
}
