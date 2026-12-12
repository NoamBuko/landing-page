import Image from 'next/image';
import { type Translations } from '@/lib/translations';
import LoopVideo from './LoopVideo';
import PhoneShot from './PhoneShot';
import Reveal from './Reveal';

interface Props {
  translations: Translations;
}

// What each project shows: a desktop recording (or a still) in a browser frame, and two phone screens.
const MEDIA: Record<string, { video?: string; image: string; phones: [string, string] }> = {
  aircor: {
    video: '/work/aircor/home.mp4',
    image: '/work/aircor/home-poster.jpg',
    phones: ['/work/aircor/renovations-mobile.jpg', '/work/aircor/ac-mobile.jpg'],
  },
  nona: {
    image: '/work/nona/home.jpg',
    phones: ['/work/nona/menu-mobile.jpg', '/work/nona/abroad-mobile.jpg'],
  },
};

export default function Work({ translations: t }: Props) {
  const w = t.work;

  return (
    <section id="work" className="relative py-24 sm:py-28 px-[5vw] bg-surface-2 border-y border-border">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="section-label text-xs font-semibold uppercase tracking-widest mb-4">
            {w.label}
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-12"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {w.h2}
          </h2>
        </Reveal>

        {/* One card per project, side by side on wide screens and stacked on phones.
            Each card: the desktop page with two phone screens on top, the text below. */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {w.projects.map((f, i) => {
            const media = MEDIA[f.id];
            return (
              <Reveal key={f.id} delay={100 + i * 100} className="h-full">
                <div className="card rounded-3xl p-6 sm:p-8 h-full">
                  <div className="flex flex-col gap-8 h-full">
                    <div className="flex flex-col flex-1">
                      <h3
                        className="text-2xl font-bold tracking-tight text-foreground"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {f.name}
                      </h3>
                      <p className="text-sm font-medium text-muted mt-1 mb-3">{f.tagline}</p>

                      <p className="text-base text-foreground/85 leading-relaxed mb-6 flex-1">{f.summary}</p>

                      <a
                        href={f.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="self-start inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-hero-dark transition-opacity hover:opacity-90"
                        style={{ backgroundColor: 'var(--color-accent)' }}
                      >
                        {f.liveCta}
                      </a>
                      <p className="mt-4 text-sm text-muted">
                        {f.pagesLabel}{' '}
                        {f.pages.map((page, i) => (
                          <span key={page.url}>
                            {i > 0 && ' · '}
                            <a
                              href={page.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-foreground underline underline-offset-4 decoration-honey/40 hover:decoration-honey"
                            >
                              {page.label}
                            </a>
                          </span>
                        ))}
                      </p>
                    </div>

                    {/* Visuals sit above the text */}
                    <div className="order-first relative pb-[14%]" dir="ltr">
                      <div className="w-[86%] rounded-xl overflow-hidden bg-hero-dark ring-1 ring-foreground/10 shadow-2xl shadow-black/50">
                        <div className="flex items-center gap-1.5 h-6 px-3 bg-foreground/[0.06]">
                          <span className="w-2 h-2 rounded-full bg-foreground/20" />
                          <span className="w-2 h-2 rounded-full bg-foreground/20" />
                          <span className="w-2 h-2 rounded-full bg-foreground/20" />
                        </div>
                        <div className="relative aspect-[1600/836]">
                          {media.video ? (
                            <LoopVideo src={media.video} poster={media.image} label={f.desktopAlt} />
                          ) : (
                            <Image
                              src={media.image}
                              alt={f.desktopAlt}
                              fill
                              sizes="(min-width: 1024px) 35vw, 80vw"
                              className="object-cover object-top"
                            />
                          )}
                        </div>
                      </div>
                      <div className="absolute right-[19%] bottom-[4%] w-[20%]">
                        <PhoneShot
                          src={media.phones[0]}
                          alt={f.phoneAlts[0]}
                          sizes="(min-width: 1024px) 8vw, 20vw"
                        />
                      </div>
                      <div className="absolute right-0 bottom-0 w-[20%]">
                        <PhoneShot
                          src={media.phones[1]}
                          alt={f.phoneAlts[1]}
                          sizes="(min-width: 1024px) 8vw, 20vw"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
