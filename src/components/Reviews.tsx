import { type Lang, type Translations } from '@/lib/translations';
import { REVIEWS } from '@/lib/reviews';
import { GOOGLE_PROFILE_URL } from '@/lib/site';
import Reveal from './Reveal';

interface Props {
  translations: Translations;
  lang: Lang;
}

const Stars = () => (
  <div className="flex gap-0.5 text-[#fbbc04]" aria-label="5/5">
    {[0, 1, 2, 3, 4].map((i) => (
      <svg key={i} width="16" height="16" viewBox="0 0 20 20" aria-hidden>
        <path fill="currentColor" d="M10 1.5l2.6 5.3 5.9.9-4.25 4.1 1 5.8L10 14.85 4.75 17.6l1-5.8L1.5 7.7l5.9-.9z" />
      </svg>
    ))}
  </div>
);

// Real client reviews (see src/lib/reviews.ts). Renders nothing until at least one is added.
export default function Reviews({ translations: t, lang }: Props) {
  if (REVIEWS.length === 0) return null;
  const r = t.reviews;

  return (
    <section id="reviews" className="relative py-24 sm:py-28 px-[5vw]">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="section-label text-xs font-semibold uppercase tracking-widest mb-4">{r.label}</p>
          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-12"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {r.h2}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {REVIEWS.map((review, i) => (
            <Reveal key={review.name.en} delay={i * 80}>
              <figure className="h-full card rounded-2xl p-6 flex flex-col gap-4">
                <Stars />
                <blockquote className="text-base text-foreground/90 leading-relaxed whitespace-pre-line">
                  “{review.text[lang]}”
                </blockquote>
                {review.original !== lang && <p className="text-xs text-muted -mt-2">{r.translatedNote}</p>}
                <figcaption className="mt-auto text-sm">
                  <span className="font-semibold text-foreground">{review.name[lang]}</span>
                  {review.business && <span className="text-muted"> · {review.business[lang]}</span>}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        {GOOGLE_PROFILE_URL && (
          <p className="mt-8 text-center">
            <a
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-honey underline underline-offset-4 decoration-honey/40 hover:decoration-honey"
            >
              {r.googleCta}
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
