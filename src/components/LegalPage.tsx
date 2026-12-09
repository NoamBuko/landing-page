import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { t, type Lang } from '@/lib/translations';
import { getLegalDoc, LEGAL_COPY, type LegalPage as Page } from '@/lib/legal';
import { LEGAL_UPDATED } from '@/lib/site';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';

function toLang(lang: string): Lang | null {
  return lang === 'en' || lang === 'he' ? lang : null;
}

export async function legalMetadata(page: Page, params: Promise<{ lang: string }>): Promise<Metadata> {
  const lang = toLang((await params).lang);
  if (!lang) return {};
  const doc = getLegalDoc(page, lang);
  const title = `${doc.title} | EnBee`;
  const url = `/${lang}/${page}`;
  return {
    title,
    description: doc.metaDescription,
    alternates: { canonical: url, languages: { he: `/he/${page}`, en: `/en/${page}` } },
    openGraph: { title, description: doc.metaDescription, url, images: `/${lang}/opengraph-image` },
    twitter: { title, description: doc.metaDescription, images: `/${lang}/opengraph-image` },
  };
}

// One legal page (accessibility statement, privacy policy or terms) with a simple header and the site footer.
export default async function LegalPage({ page, params }: { page: Page; params: Promise<{ lang: string }> }) {
  const lang = toLang((await params).lang);
  if (!lang) notFound();
  const doc = getLegalDoc(page, lang);
  const c = LEGAL_COPY[lang];
  const otherLang = lang === 'he' ? 'en' : 'he';

  return (
    <div className="min-h-dvh flex flex-col">
      <header className="px-4 sm:px-[5vw] py-5 border-b border-border">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
          <Link href={`/${lang}`} className="inline-flex items-center gap-2.5" aria-label={c.backHome}>
            <img src="/logo.svg" alt="" width={40} height={40} className="w-10 h-10 shrink-0 rounded-[0.6rem]" />
            <span className="text-lg font-bold leading-tight tracking-tight text-foreground" style={{ fontFamily: 'var(--font-brand)' }}>
              En<span className="text-honey">Bee</span>
            </span>
          </Link>
          <Link
            href={`/${otherLang}/${page}`}
            hrefLang={otherLang}
            lang={otherLang}
            className="text-sm font-medium text-foreground px-4 py-2 rounded-full border border-border bg-surface transition-colors hover:border-honey"
          >
            {c.switchLabel}
          </Link>
        </div>
      </header>

      <main id="main" className="flex-1 px-4 sm:px-[5vw] py-12 sm:py-16">
        <article className="max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3" style={{ fontFamily: 'var(--font-display)' }}>
            {doc.title}
          </h1>
          <p className="text-sm text-muted mb-8">
            {c.updated} {LEGAL_UPDATED[lang]}
          </p>
          <p className="text-base sm:text-lg text-foreground/90 leading-relaxed mb-10">{doc.intro}</p>

          {doc.sections.map((s) => (
            <section key={s.h} className="mb-9">
              <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                {s.h}
              </h2>
              {s.body.map((b, i) =>
                typeof b === 'string' ? (
                  <p key={i} className="text-base text-muted leading-relaxed mb-3">
                    {b}
                  </p>
                ) : (
                  <ul key={i} className="flex flex-col gap-2 mb-3">
                    {b.list.map((item) => (
                      <li key={item} className="flex gap-3 text-base text-muted leading-relaxed">
                        <span aria-hidden className="hex shrink-0 w-2 h-2.5 mt-[0.55rem] bg-honey" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}

          <Link href={`/${lang}`} className="inline-flex mt-4 text-sm font-semibold text-honey hover:underline underline-offset-4">
            {lang === 'he' ? '→ ' : '← '}
            {c.backHome}
          </Link>
        </article>
      </main>

      <Footer translations={t[lang]} />
      <WhatsAppButton lang={lang} />
    </div>
  );
}
