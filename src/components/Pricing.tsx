import { type Translations } from '@/lib/translations';
import Reveal from './Reveal';

interface Props {
  translations: Translations;
}

const CheckIcon = ({ className = 'text-honey' }: { className?: string }) => (
  <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden className={`shrink-0 mt-0.5 ${className}`}>
    <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Pricing: the one-time package (with the launch discount) and the optional EnBee Pro monthly plan.
export default function Pricing({ translations: t }: Props) {
  const p = t.pricing;
  const pk = p.package;
  const care = p.care;

  return (
    <section id="pricing" className="relative isolate overflow-hidden py-24 sm:py-28 px-[5vw]">
      <div aria-hidden className="honey-glow absolute -z-10 left-1/2 top-1/3 -translate-x-1/2 w-[44rem] h-[30rem]" />
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <p className="section-label text-xs font-semibold uppercase tracking-widest mb-4">{p.label}</p>
          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-12 max-w-2xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {p.h2}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-[1.15fr_1fr] gap-5 items-stretch">
          {/* The package */}
          <Reveal>
            <div className="relative h-full flex flex-col rounded-3xl p-7 sm:p-9 bg-surface ring-2 ring-honey shadow-2xl shadow-honey/10">
              <span className="absolute -top-3.5 start-7 px-3.5 py-1 rounded-full bg-honey text-hero-dark text-xs font-bold uppercase tracking-wider">
                {pk.badge}
              </span>
              <h3 className="text-xl font-semibold text-foreground mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                {pk.name}
              </h3>
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="text-5xl sm:text-6xl font-bold text-white tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
                  {pk.price}
                </span>
                <span className="text-xl font-semibold text-muted line-through decoration-2 decoration-honey/70">{pk.oldPrice}</span>
              </div>
              <p className="text-sm text-muted mt-1">
                {pk.priceNote} · <span className="text-honey font-medium">{pk.until}</span>
              </p>

              <ul className="space-y-3 my-7">
                {pk.items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-base text-foreground/90 leading-relaxed">
                    <CheckIcon />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                <a
                  href="#contact"
                  className="w-full inline-flex items-center justify-center px-7 py-3.5 rounded-full text-base font-semibold bg-honey text-hero-dark transition-opacity hover:opacity-90"
                >
                  {pk.cta}
                </a>
                <p className="text-xs text-muted text-center mt-3">{pk.fine}</p>
              </div>
            </div>
          </Reveal>

          {/* EnBee Pro */}
          <Reveal delay={100}>
            <div className="h-full flex flex-col card rounded-3xl p-7 sm:p-9">
              <div className="flex items-center justify-between gap-3 mb-4">
                <h3 className="text-xl font-semibold text-foreground" style={{ fontFamily: 'var(--font-display)' }}>
                  {care.name}
                </h3>
                <span className="px-3 py-1 rounded-full border border-border text-xs font-medium text-muted">{care.badge}</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-bold text-white tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
                  {care.price}
                </span>
                <span className="text-base text-muted">{care.per}</span>
              </div>
              <p className="text-sm text-muted mt-1">{care.priceNote}</p>
              <p className="mt-4 w-fit px-3 py-1 rounded-full bg-honey/10 ring-1 ring-honey/30 text-sm font-semibold text-honey">
                {care.promo}
              </p>

              <ul className="space-y-3 my-7">
                {care.items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-base text-foreground/85 leading-relaxed">
                    <CheckIcon className="text-muted" />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-auto text-sm text-muted">{care.fine}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
