import Image from 'next/image';
import { type Translations } from '@/lib/translations';
import Reveal from './Reveal';

interface Props {
  translations: Translations;
}

// The team behind EnBee: first names, roles and one line each, so clients know who they'll talk to.
export default function About({ translations: t }: Props) {
  const ab = t.about;

  return (
    <section id="about" className="relative py-20 sm:py-24 px-[5vw] bg-surface-2 border-y border-border">
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <p className="section-label text-xs font-semibold uppercase tracking-widest mb-4 w-full justify-center">
            {ab.label}
          </p>
          <p className="text-base sm:text-lg text-muted leading-relaxed text-center max-w-xl mx-auto mb-10">
            {ab.intro}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {ab.members.map((m, i) => (
            <Reveal key={m.name} delay={i * 100}>
              <div className="h-full card rounded-2xl p-6 sm:p-7 flex flex-col items-center text-center">
                <Image
                  src={m.photo}
                  alt={m.name}
                  width={200}
                  height={200}
                  className="rounded-full w-24 sm:w-28 ring-2 ring-honey/70 ring-offset-4 ring-offset-surface mb-5"
                />
                <h3 className="text-2xl font-bold text-foreground tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
                  {m.name}
                </h3>
                <p className="text-sm font-medium text-honey mt-1 mb-3">{m.role}</p>
                <p className="text-base text-muted leading-relaxed">{m.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
