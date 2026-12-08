'use client';
import { useEffect, useRef, useState } from 'react';
import { type Translations } from '@/lib/translations';
import Reveal from './Reveal';

interface Props {
  translations: Translations;
}

// The four steps as a timeline: numbers in outlined honey hexagons, joined by a dashed honey line
// on large screens. One step at a time fills with honey: the hovered one on large screens with a
// mouse, and the one in the middle of the screen while scrolling on phones and tablets.
export default function HowItWorks({ translations: t }: Props) {
  const steps = t.howItWorks.steps;
  const [active, setActive] = useState<number | null>(null);
  const [hoverMode, setHoverMode] = useState(false);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  // Large screens with a mouse use hover; everything else follows the scroll
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)');
    const update = () => {
      setHoverMode(mq.matches);
      setActive(null);
    };
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Scroll mode: fill the last step whose top has passed just below the middle of the screen,
  // until the section has scrolled away
  useEffect(() => {
    if (hoverMode) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const items = itemRefs.current.filter(Boolean) as HTMLLIElement[];
      const line = window.innerHeight * 0.55;
      let next: number | null = null;
      items.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= line) next = i;
      });
      const last = items[items.length - 1];
      if (last && last.getBoundingClientRect().bottom < window.innerHeight * 0.15) next = null;
      setActive(next);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [hoverMode]);

  return (
    <section id="process" className="relative isolate overflow-hidden py-24 sm:py-28 px-[5vw]">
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
          {/* A dashed wave through the badge centers (up, down, up between them), large screens only.
              The badges sit at x = 0, 100, 200, 300 of the viewBox; the stroke keeps its size when stretched. */}
          <Reveal className="hidden lg:block absolute top-8 -translate-y-1/2 inset-x-[12.5%]">
            <svg aria-hidden viewBox="0 0 300 40" preserveAspectRatio="none" className="block w-full h-10 overflow-visible">
              <path
                d="M0 20 C 30 -2, 70 -2, 100 20 S 170 42, 200 20 S 270 -2, 300 20"
                fill="none"
                stroke="var(--color-honey)"
                strokeWidth="2"
                strokeDasharray="3 7"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </Reveal>

          <ol className="relative grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-0">
          {steps.map((step, i) => {
            const on = active === i;
            return (
              <li
                key={step.num}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                onMouseEnter={hoverMode ? () => setActive(i) : undefined}
                onMouseLeave={hoverMode ? () => setActive((a) => (a === i ? null : a)) : undefined}
              >
                <Reveal delay={i * 120}>
                  <div className="flex gap-5 lg:flex-col lg:items-center lg:gap-0 lg:px-4 lg:text-center">
                    <div className="relative shrink-0 lg:mb-6">
                      <div
                        className={`hex relative grid place-items-center w-16 h-[4.5rem] -my-1 text-xl font-bold bg-honey transition-colors duration-300 ${
                          on ? 'text-hero-dark' : 'text-honey'
                        }`}
                        style={{ fontFamily: 'var(--font-brand)' }}
                      >
                        {/* The outline: an inner dark hexagon inset by 2px over the honey one; it fades out to fill the badge */}
                        <span
                          aria-hidden
                          className={`hex absolute inset-[2px] bg-background transition-opacity duration-300 ${on ? 'opacity-0' : 'opacity-100'}`}
                        />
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
