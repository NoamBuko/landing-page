import { type Translations } from '@/lib/translations';
import HexIcon, { type HexIconName } from './HexIcon';
import Reveal from './Reveal';

interface Props {
  translations: Translations;
}

// One hexagon icon per service card, picked by the `icon` key in translations.
const ICONS: Record<string, HexIconName> = {
  site: 'phone', // a mobile-first website
  maps: 'pin', // the Google Business profile
  seo: 'search', // basic SEO
};

// "What you get": the three things included in the package.
export default function Services({ translations: t }: Props) {
  const s = t.services;

  return (
    <section id="services" className="relative py-24 sm:py-28 px-[5vw]">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <p className="section-label text-xs font-semibold uppercase tracking-widest mb-4">
            {s.label}
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-12 max-w-2xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {s.h2}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {s.items.map((item, i) => (
            <Reveal key={item.icon} delay={i * 100}>
              <div className="h-full card card-hover rounded-2xl p-6 sm:p-7">
                <HexIcon name={ICONS[item.icon] ?? 'phone'} className="mb-5" />
                <h3
                  className="text-lg font-semibold text-foreground mb-2"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {item.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={300}>
          <p className="hex-dot mt-10 mx-auto w-fit px-5 py-2.5 rounded-full border border-honey/30 bg-honey/[0.07] text-sm sm:text-base font-semibold text-foreground text-center">
            {s.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
