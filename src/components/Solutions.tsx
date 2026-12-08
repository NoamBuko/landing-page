import Image from 'next/image';
import { type Translations } from '@/lib/translations';
import HexIcon, { type HexIconName } from './HexIcon';
import Reveal from './Reveal';

interface Props {
  translations: Translations;
}

// One hexagon icon per group: site upgrades, then systems
const GROUP_ICONS: HexIconName[] = ['sparkle', 'grid'];

// A screenshot inside a simple browser window
function BrowserShot({ src, alt, sizes, className = '' }: { src: string; alt: string; sizes: string; className?: string }) {
  return (
    <div className={`rounded-xl overflow-hidden ring-1 ring-foreground/10 shadow-2xl shadow-black/60 bg-white ${className}`}>
      <div className="flex items-center gap-1.5 h-6 px-3 bg-[#e8ebf0]" aria-hidden>
        <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
        <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
        <span className="w-2 h-2 rounded-full bg-[#28c840]" />
      </div>
      <Image src={src} alt={alt} width={2880} height={1560} sizes={sizes} className="w-full h-auto" />
    </div>
  );
}

// EnBee Solutions: site upgrades and custom systems, with Pri Hadar as the case study.
export default function Solutions({ translations: t }: Props) {
  const s = t.solutions;

  return (
    <section id="solutions" className="relative isolate overflow-hidden py-20 sm:py-28 px-[5vw] bg-surface-2 border-y border-border">
      <div aria-hidden className="honey-glow absolute -z-10 end-[-10rem] top-10 w-[36rem] h-[28rem]" />
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <p className="section-label text-xs font-semibold uppercase tracking-widest mb-4">{s.label}</p>
          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4 max-w-2xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {s.h2}
          </h2>
          <p className="text-base sm:text-lg text-muted leading-relaxed max-w-2xl mb-8 sm:mb-12">{s.sub}</p>
        </Reveal>

        {/* What we build */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          {s.groups.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 100} className="h-full">
              <div className="h-full card rounded-3xl p-5 sm:p-8">
                <div className="flex items-center gap-3 mb-4 sm:mb-6">
                  <HexIcon name={GROUP_ICONS[gi] ?? 'sparkle'} size={40} />
                  <h3 className="text-xl font-bold text-foreground" style={{ fontFamily: 'var(--font-display)' }}>
                    {group.title}
                  </h3>
                </div>
                <ul className="grid grid-cols-2 gap-x-4 sm:gap-x-6 gap-y-4 sm:gap-y-5">
                  {group.items.map((item) => (
                    <li key={item.title} className="flex gap-2 sm:gap-3">
                      <span aria-hidden className="hex shrink-0 w-2 h-2.5 mt-[0.45rem] bg-honey" />
                      <div>
                        <p className="text-sm sm:text-base font-semibold text-foreground leading-snug">{item.title}</p>
                        <p className="text-xs sm:text-sm text-muted leading-relaxed mt-0.5 sm:mt-1">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Case study: Pri Hadar */}
        <Reveal>
          <div className="mt-4 sm:mt-5 card rounded-3xl p-5 sm:p-10 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.25fr] gap-6 lg:gap-12 items-center">
              <div>
                <span className="hex-dot inline-block px-3 py-1 rounded-full border border-border text-xs font-medium text-muted mb-4">
                  {s.caseLabel}
                </span>
                <h3
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {s.caseName}
                </h3>
                <p className="text-sm text-honey font-medium mt-1 mb-4">{s.caseTagline}</p>
                <p className="text-base text-foreground/85 leading-relaxed">{s.caseDesc}</p>

                <figure className="mt-4 sm:mt-6 ps-4 border-s-2 border-honey">
                  <blockquote className="text-lg font-semibold text-foreground leading-snug">“{s.caseQuote}”</blockquote>
                  <figcaption className="text-sm text-muted mt-1.5">
                    {s.caseQuoteBy}
                    {s.caseQuoteNote && <span className="block text-xs mt-0.5">{s.caseQuoteNote}</span>}
                  </figcaption>
                </figure>

                <a
                  href={s.caseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 sm:mt-7 text-sm font-semibold text-honey hover:underline underline-offset-4"
                >
                  {s.caseLive}
                </a>
              </div>

              {/* Phones: just the dashboard. Larger screens: dashboard in front, calendar behind */}
              <div className="relative sm:pb-[24%]" dir="ltr">
                <BrowserShot
                  src="/work/calendar.png"
                  alt={s.calendarAlt}
                  sizes="(min-width: 1024px) 32rem, 80vw"
                  className="hidden sm:block w-[82%] ms-auto opacity-90"
                />
                <BrowserShot
                  src="/work/dashboard.png"
                  alt={s.dashboardAlt}
                  sizes="(min-width: 1024px) 32rem, 90vw"
                  className="sm:absolute sm:bottom-0 sm:left-0 sm:w-[82%]"
                />
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-8 sm:mt-12 flex flex-col items-center text-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-base font-semibold bg-honey text-hero-dark transition-opacity hover:opacity-90"
            >
              {s.cta}
            </a>
            <p className="text-sm text-muted mt-3">{s.ctaNote}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
