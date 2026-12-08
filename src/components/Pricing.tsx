import { type Translations } from '@/lib/translations';
import Reveal from './Reveal';
import Plans from './Plans';

interface Props {
  translations: Translations;
}

const CheckIcon = ({ className = 'text-honey' }: { className?: string }) => (
  <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden className={`shrink-0 mt-0.5 ${className}`}>
    <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Pricing: the one-time package (with the launch discount) and the optional monthly plans.
export default function Pricing({ translations: t }: Props) {
  const p = t.pricing;
  const pk = p.package;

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

        {/* The package */}
        <Reveal>
          <div className="relative rounded-3xl p-7 sm:p-10 bg-surface ring-2 ring-honey shadow-2xl shadow-honey/10 grid grid-cols-1 md:grid-cols-[1fr_1.1fr] gap-8 md:gap-12">
            <span className="absolute -top-3.5 start-7 sm:start-10 px-3.5 py-1 rounded-full bg-honey text-hero-dark text-xs font-bold uppercase tracking-wider hex-dot-ink">
              {pk.badge}
            </span>

            <div className="flex flex-col">
              <h3 className="text-xl font-semibold text-foreground mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                {pk.name}
              </h3>
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="text-5xl sm:text-6xl font-bold text-foreground tracking-tight" style={{ fontFamily: 'var(--font-brand)' }}>
                  {pk.price}
                </span>
                <span style={{ fontFamily: 'var(--font-brand)' }} className="text-xl font-semibold text-muted line-through decoration-2 decoration-honey/70">{pk.oldPrice}</span>
              </div>
              <p className="text-sm text-muted mt-1">{pk.priceNote}</p>
              <p className="text-sm text-honey font-medium mt-0.5">{pk.until}</p>

              <div className="mt-8 md:mt-auto md:pt-8 hidden md:block">
                <a
                  href="#contact"
                  className="w-full inline-flex items-center justify-center px-7 py-3.5 rounded-full text-base font-semibold bg-honey text-hero-dark transition-opacity hover:opacity-90"
                >
                  {pk.cta}
                </a>
                <p className="text-xs text-muted text-center mt-3">{pk.fine}</p>
              </div>
            </div>

            <div className="md:border-s md:border-border md:ps-12">
              <ul className="space-y-3.5">
                {pk.items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-base text-foreground/90 leading-relaxed">
                    <CheckIcon />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 md:hidden">
                <a
                  href="#contact"
                  className="w-full inline-flex items-center justify-center px-7 py-3.5 rounded-full text-base font-semibold bg-honey text-hero-dark transition-opacity hover:opacity-90"
                >
                  {pk.cta}
                </a>
                <p className="text-xs text-muted text-center mt-3">{pk.fine}</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Plans plans={p.plans} />
      </div>
    </section>
  );
}
