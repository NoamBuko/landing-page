import { type Translations } from '@/lib/translations';
import Reveal from './Reveal';

interface Props {
  translations: Translations;
}

// The four steps as a timeline: honey hexagon badges joined by a line. Across the page on
// large screens, down the side on phones and tablets. No cards, so it reads differently
// from the "What you get" grid just above it.
export default function HowItWorks({ translations: t }: Props) {
  const steps = t.howItWorks.steps;

  return (
    <section id="process" className="relative isolate overflow-hidden py-24 sm:py-28 px-[5vw]">
      <div aria-hidden className="honeycomb absolute inset-0 -z-10" />
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <p className="section-label text-xs font-semibold uppercase tracking-widest mb-4">
            {t.howItWorks.label}
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-14 lg:mb-16"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.howItWorks.h2}
          </h2>
        </Reveal>

        <div className="relative">
          {/* The connecting line: horizontal through the badge centers on large screens, vertical below */}
          <div
            aria-hidden
            className="hidden lg:block absolute top-8 inset-x-[12.5%] h-0.5 bg-gradient-to-r from-honey/20 via-honey/60 to-honey/20"
          />
          <div
            aria-hidden
            className="lg:hidden absolute top-8 bottom-8 start-8 w-0.5 -translate-x-1/2 rtl:translate-x-1/2 bg-gradient-to-b from-honey/60 to-honey/15"
          />

          <ol className="relative grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-0">
          {steps.map((step, i) => {
            const last = i === steps.length - 1;
            return (
              <li key={step.num}>
                <Reveal delay={i * 120}>
                  <div className="flex gap-5 lg:flex-col lg:items-center lg:gap-0 lg:px-4 lg:text-center">
                    <div className="relative shrink-0 lg:mb-6">
                      {/* The last step ("live") glows: it is where the process lands */}
                      {last && <div aria-hidden className="honey-glow absolute -inset-6" />}
                      <div
                        className={`hex relative grid place-items-center w-16 h-[4.5rem] -my-1 text-xl font-bold ${
                          last ? 'bg-honey text-hero-dark' : 'bg-surface text-honey'
                        }`}
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {/* A honey outline for the open badges: an inner hexagon inset by 2px */}
                        {!last && <span aria-hidden className="hex absolute inset-0 bg-honey/70" />}
                        {!last && <span aria-hidden className="hex absolute inset-[2px] bg-surface" />}
                        <span className="relative">{step.num}</span>
                      </div>
                    </div>
                    <div className="pt-2 lg:pt-0">
                      <h3
                        className="text-lg font-semibold text-foreground mb-2"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {step.title}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed lg:max-w-[22ch] lg:mx-auto">{step.desc}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
          </ol>
        </div>
      </div>
    </section>
  );
}
