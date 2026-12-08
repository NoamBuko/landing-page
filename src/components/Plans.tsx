'use client';
import { useEffect, useRef, useState } from 'react';
import { type Translations } from '@/lib/translations';
import Reveal from './Reveal';

type PlansCopy = Translations['pricing']['plans'];

const CheckIcon = ({ className = 'text-honey' }: { className?: string }) => (
  <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden className={`shrink-0 mt-0.5 ${className}`}>
    <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// The optional monthly plans (Basic / Pro / Max) with a monthly / yearly switch. Pro is the highlighted one.
// Wide screens: three cards side by side. Smaller screens: a swipeable row that opens on Pro,
// with Basic / Pro / Max tabs above it that follow the swipe.
export default function Plans({ plans: p }: { plans: PlansCopy }) {
  const [yearly, setYearly] = useState(false);
  const proIndex = Math.max(
    0,
    p.tiers.findIndex((tier) => tier.id === 'pro'),
  );
  const [active, setActive] = useState(proIndex);
  const rowRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // How far (in px) a card's center is from the row's center
  const offsetOf = (i: number) => {
    const row = rowRef.current;
    const card = cardRefs.current[i];
    if (!row || !card) return 0;
    const r = row.getBoundingClientRect();
    const c = card.getBoundingClientRect();
    return c.left + c.width / 2 - (r.left + r.width / 2);
  };

  const scrollToCard = (i: number, behavior: ScrollBehavior = 'smooth') => {
    rowRef.current?.scrollBy({ left: offsetOf(i), behavior });
  };

  // When the row scrolls (only on smaller screens), start on Pro
  useEffect(() => {
    const row = rowRef.current;
    if (row && row.scrollWidth > row.clientWidth + 1) scrollToCard(proIndex, 'instant');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the tabs in step with the card nearest the center
  const onRowScroll = () => {
    let best = 0;
    let bestDist = Infinity;
    p.tiers.forEach((_, i) => {
      const d = Math.abs(offsetOf(i));
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setActive(best);
  };

  return (
    <div className="mt-20 sm:mt-24">
      <Reveal>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8 lg:mb-10">
          <div className="max-w-2xl">
            <p className="section-label text-xs font-semibold uppercase tracking-widest mb-3">{p.label}</p>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-3" style={{ fontFamily: 'var(--font-display)' }}>
              {p.h3}
            </h3>
            <p className="text-base text-muted leading-relaxed">{p.sub}</p>
          </div>

          {/* Monthly / yearly switch */}
          <div
            role="group"
            aria-label={`${p.monthly} / ${p.yearly}`}
            className="relative grid grid-cols-2 w-full sm:w-80 shrink-0 p-1 rounded-full bg-surface border border-border"
          >
            <span
              aria-hidden
              className={`absolute inset-y-1 start-1 w-[calc(50%-0.25rem)] rounded-full bg-honey shadow-lg shadow-honey/20 transition-transform duration-300 ease-out ${
                yearly ? 'ltr:translate-x-full rtl:-translate-x-full' : ''
              }`}
            />
            <button
              type="button"
              aria-pressed={!yearly}
              onClick={() => setYearly(false)}
              className={`relative z-10 py-2.5 rounded-full text-sm font-semibold transition-colors ${
                yearly ? 'text-muted hover:text-foreground' : 'text-hero-dark'
              }`}
            >
              {p.monthly}
            </button>
            <button
              type="button"
              aria-pressed={yearly}
              onClick={() => setYearly(true)}
              className={`relative z-10 py-2.5 rounded-full text-sm font-semibold transition-colors inline-flex items-center justify-center gap-1.5 ${
                yearly ? 'text-hero-dark' : 'text-muted hover:text-foreground'
              }`}
            >
              {p.yearly}
              <span
                className={`px-1.5 py-0.5 rounded-full text-[0.65rem] font-bold leading-none transition-colors ${
                  yearly ? 'bg-hero-dark/15 text-hero-dark' : 'bg-honey/15 text-honey'
                }`}
              >
                {p.yearlyBadge}
              </span>
            </button>
          </div>
        </div>
      </Reveal>

      <Reveal>
        {/* Plan tabs: smaller screens only, follow the swipe */}
        <div className="lg:hidden flex justify-center gap-2 mb-2" role="tablist" aria-label={p.label}>
          {p.tiers.map((tier, i) => (
            <button
              key={tier.id}
              type="button"
              role="tab"
              aria-selected={active === i}
              onClick={() => scrollToCard(i)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                active === i ? 'bg-honey text-hero-dark' : 'border border-border text-muted hover:text-foreground'
              }`}
            >
              {tier.id === 'pro' ? '★ ' : ''}
              {tier.name}
            </button>
          ))}
        </div>

        {/* The cards: a swipeable row on smaller screens, three columns on wide screens */}
        <div
          ref={rowRef}
          onScroll={onRowScroll}
          className="no-scrollbar flex lg:grid lg:grid-cols-3 gap-4 lg:gap-6 items-stretch overflow-x-auto lg:overflow-visible snap-x snap-mandatory -mx-[5vw] px-[5vw] lg:mx-0 lg:px-0 pt-5 pb-6 lg:pb-0"
        >
          {p.tiers.map((tier, i) => {
            const featured = tier.id === 'pro';
            return (
              <div
                key={tier.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className={`relative shrink-0 w-[82%] sm:w-[46%] lg:w-auto snap-center flex flex-col rounded-3xl p-6 sm:p-8 ${
                  featured ? 'bg-surface ring-2 ring-honey shadow-2xl shadow-honey/15' : 'card card-hover'
                }`}
              >
                {featured && (
                  <>
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-b from-honey/[0.07] to-transparent to-50%"
                    />
                    <span className="absolute -top-3.5 start-1/2 ltr:-translate-x-1/2 rtl:translate-x-1/2 px-3.5 py-1 rounded-full bg-honey text-hero-dark text-xs font-bold uppercase tracking-wider whitespace-nowrap">
                      ★ {p.recommended}
                    </span>
                  </>
                )}

                <div className="relative flex flex-col h-full">
                  <h4
                    className={`text-2xl font-bold tracking-tight ${featured ? 'text-honey' : 'text-foreground'}`}
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {tier.name}
                  </h4>
                  <p className="text-sm text-muted mt-1 lg:min-h-[2.5rem]">{tier.tagline}</p>

                  <div className="mt-5 pb-6 border-b border-border">
                    <div key={yearly ? 'y' : 'm'} className="price-swap flex items-baseline gap-2">
                      <span className="text-4xl sm:text-5xl font-bold text-white tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
                        {yearly ? tier.yearly : tier.monthly}
                      </span>
                      <span className="text-base text-muted">{yearly ? p.perYear : p.perMonth}</span>
                    </div>
                    <p className={`text-sm mt-1.5 ${yearly ? 'text-honey font-medium' : 'text-muted'}`}>
                      {yearly ? tier.saveNote : tier.yearlyNote}
                    </p>
                  </div>

                  {tier.includes && <p className="text-sm font-semibold text-foreground/70 mt-6 -mb-2">{tier.includes}</p>}
                  <ul className="space-y-3 mt-6 mb-8">
                    {tier.items.map((item) => (
                      <li key={item} className="flex gap-2.5 text-[0.95rem] text-foreground/90 leading-relaxed">
                        <CheckIcon className={featured ? 'text-honey' : 'text-honey/70'} />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className={`mt-auto w-full inline-flex items-center justify-center px-6 py-3 rounded-full text-[0.95rem] font-semibold transition-colors ${
                      featured ? 'bg-honey text-hero-dark hover:opacity-90' : 'border border-border text-foreground hover:border-honey/60 hover:text-honey'
                    }`}
                  >
                    {tier.cta}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>

      <Reveal>
        <div className="mt-6 lg:mt-10 flex flex-col items-center text-center gap-4">
          <ul className="flex flex-wrap justify-center gap-2.5">
            {p.perks.map((perk) => (
              <li
                key={perk}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-honey/10 ring-1 ring-honey/25 text-sm font-medium text-honey"
              >
                <CheckIcon className="text-honey -mt-px" />
                {perk}
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted max-w-3xl leading-relaxed">{p.smallChange}</p>
          <p className="text-sm text-foreground/80 font-medium">{p.hostingOnly}</p>
        </div>
      </Reveal>
    </div>
  );
}
