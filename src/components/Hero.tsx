import { type Translations } from '@/lib/translations';
import { GOOGLE_PROFILE_URL } from '@/lib/site';

interface Props {
  translations: Translations;
}

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="text-honey">
    <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Star = () => (
  <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden className="text-honey">
    <path
      fill="currentColor"
      d="M10 1.5l2.6 5.3 5.9.9-4.25 4.1 1 5.8L10 14.85 4.75 17.6l1-5.8L1.5 7.7l5.9-.9z"
    />
  </svg>
);

export default function Hero({ translations: t }: Props) {
  // The hero animates in with plain CSS (hero-in in globals.css), not the scroll-triggered Reveal
  // used further down: it is visible from the first paint, before any JavaScript loads.
  // The hero fills exactly one screen (min-h-svh) with its content centered. Below it, a tall
  // gradient fades the navy softly into the page background as you scroll.
  return (
    <>
    <section className="relative isolate overflow-hidden min-h-svh flex flex-col items-center justify-center px-[5vw] pt-32 pb-12 sm:pt-[max(8.5rem,14vh)] sm:pb-[max(2.5rem,6vh)] text-center bg-hero-dark">
      {/* Background: the faint honeycomb used across the page plus a soft honey glow behind the headline (see globals.css) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="honeycomb hero-honeycomb absolute inset-0" />
        <div className="hero-glow absolute left-1/2 top-[10%] h-[min(32rem,90vw)] w-[min(60rem,150vw)] -translate-x-1/2" />
      </div>

      <div className="hero-in" style={{ animationDelay: '40ms' }}>
        <p
          className="hex-dot font-semibold tracking-[0.22em] uppercase mb-5 text-honey"
          style={{ fontSize: 'clamp(0.7rem, min(0.6rem + 0.4vw, 0.4rem + 0.9vh), 1rem)' }}
        >
          {t.hero.eyebrow}
        </p>
      </div>

      <div className="hero-in-solid" style={{ animationDelay: '80ms' }}>
        <h1
          className="font-bold leading-[1.04] tracking-tight text-foreground text-balance mb-[max(1rem,2.5vh)] max-w-[24ch]"
          style={{
            fontFamily: 'var(--font-display)',
            // As big as the screen allows: limited by both width and height, so the whole hero
            // (buttons included) still fits in one screen on short laptops and tall monitors alike.
            fontSize: 'clamp(2.25rem, min(1rem + 6vw, 0.5rem + 10vh), 7rem)',
          }}
        >
          {t.hero.h1Lead}
          <span className="text-honey">{t.hero.h1Accent}</span>
        </h1>
      </div>

      <div className="hero-in" style={{ animationDelay: '140ms' }}>
        <p
          className="text-foreground/75 leading-relaxed text-balance max-w-[38ch] sm:max-w-[48ch] mx-auto mb-[max(1.75rem,4vh)]"
          style={{ fontSize: 'clamp(1.05rem, min(0.9rem + 0.9vw, 0.5rem + 2.3vh), 1.9rem)' }}
        >
          {t.hero.sub}
        </p>
      </div>

      <div className="hero-in" style={{ animationDelay: '200ms' }}>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 lg:px-9 lg:py-4 rounded-full text-sm lg:text-lg font-semibold bg-honey text-hero-dark transition-opacity hover:opacity-90"
          >
            {t.hero.cta1}
          </a>
          <a
            href="#work"
            className="relative w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 lg:px-9 lg:py-4 rounded-full text-sm lg:text-lg font-semibold text-foreground border border-foreground/30 hover:border-foreground transition-colors"
          >
            <span aria-hidden className="cta-comet" />
            {t.hero.cta2}
          </a>
        </div>
      </div>

      {/* One proof row: the Google rating first, then the checkmarks, split by thin dividers */}
      <div className="hero-in" style={{ animationDelay: '240ms' }}>
        <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 mt-[max(1.5rem,3.5vh)] text-sm lg:text-base font-medium text-foreground/75">
          <li>
            <a
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.hero.ratingLabel}
              className="flex items-center gap-2 text-foreground/90 hover:text-foreground transition-colors"
            >
              <span className="flex items-center gap-0.5" dir="ltr">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} />
                ))}
              </span>
              {t.hero.rating}
            </a>
          </li>
          {t.hero.stats.map((stat) => (
            <li key={stat} className="flex items-center gap-5">
              <span aria-hidden className="hidden sm:block w-px h-4 bg-foreground/20" />
              <span className="flex items-center gap-1.5">
                <CheckIcon />
                {stat}
              </span>
            </li>
          ))}
        </ul>
      </div>
      {/* Scroll cue: desktop and tablet only, hidden on short windows where it could crowd the badges */}
      <a
        href="#work"
        aria-label={t.hero.scrollCue}
        className="hidden md:flex [@media(max-height:640px)]:hidden absolute bottom-[max(1.25rem,3vh)] left-1/2 -translate-x-1/2 items-center justify-center w-11 h-11 rounded-full border border-foreground/25 text-foreground/70 hover:text-foreground hover:border-foreground/60 transition-colors"
      >
        <svg className="scroll-cue" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
          <path d="M5 8l5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
    </>
  );
}
