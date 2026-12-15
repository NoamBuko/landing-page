import { type Translations } from '@/lib/translations';
import { BUSINESS_ID, EMAIL, PHONE_DISPLAY, PHONE_TEL } from '@/lib/site';

interface Props {
  translations: Translations;
}

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

export default function Footer({ translations: t }: Props) {
  const f = t.footer;
  const linkClass = 'text-sm text-muted hover:text-foreground transition-colors';

  return (
    <footer className="pt-12 pb-24 sm:pb-10 px-[5vw] border-t border-border bg-background">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-8 mb-10">
          {/* Brand */}
          <div>
            <p
              className="text-base font-bold text-foreground tracking-tight mb-1"
              style={{ fontFamily: 'var(--font-brand)' }}
            >
              En<span className="text-honey-deep">Bee</span>
            </p>
            <p className="text-sm text-muted">{f.tagline}</p>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--color-accent-ink)' }}>
              {f.contactHeading}
            </p>
            <ul className="flex flex-col gap-2">
              {PHONE_TEL && (
                <li>
                  <a href={`tel:${PHONE_TEL}`} className={linkClass} dir="ltr">
                    {PHONE_DISPLAY}
                  </a>
                </li>
              )}
              {WHATSAPP_NUMBER && (
                <li>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t.contact.whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    WhatsApp
                  </a>
                </li>
              )}
              {EMAIL && (
                <li>
                  <a href={`mailto:${EMAIL}`} className={linkClass}>
                    {EMAIL}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Legal pages */}
        <nav aria-label={f.legalNav} className="mb-6">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <a href={f.blog.href} className={linkClass}>
                {f.blog.label}
              </a>
            </li>
            {f.legal.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={linkClass}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center justify-between gap-4 flex-wrap pt-6 border-t border-border">
          <p className="text-xs text-muted">
            {f.copyright}
            {BUSINESS_ID && ` · ${f.businessIdLabel} ${BUSINESS_ID}`}
          </p>
          <p className="text-xs text-muted">{f.location}</p>
        </div>
      </div>
    </footer>
  );
}
