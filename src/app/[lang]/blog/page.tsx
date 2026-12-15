import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { type Lang } from '@/lib/translations';
import { BLOG_COPY, POSTS, formatDate } from '@/lib/blog';
import BlogShell from '@/components/BlogShell';

type Props = { params: Promise<{ lang: string }> };

function toLang(lang: string): Lang | null {
  return lang === 'en' || lang === 'he' ? lang : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = toLang((await params).lang);
  if (!lang) return {};
  const c = BLOG_COPY[lang];
  const url = `/${lang}/blog`;
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: { canonical: url, languages: { he: '/he/blog', en: '/en/blog', 'x-default': '/he/blog' } },
    openGraph: { title: c.metaTitle, description: c.metaDescription, url, images: `/${lang}/opengraph-image` },
    twitter: { title: c.metaTitle, description: c.metaDescription, images: `/${lang}/opengraph-image` },
  };
}

export default async function BlogIndex({ params }: Props) {
  const lang = toLang((await params).lang);
  if (!lang) notFound();
  const c = BLOG_COPY[lang];
  const posts = [...POSTS].sort((a, b) => b.published.localeCompare(a.published));

  return (
    <BlogShell lang={lang} switchHref={`/${lang === 'he' ? 'en' : 'he'}/blog`}>
      <section className="px-4 sm:px-[5vw] py-14 sm:py-20">
        <div className="max-w-3xl mx-auto">
          <p className="section-label text-xs font-bold uppercase tracking-widest mb-4 text-honey">{c.label}</p>
          <h1
            className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {c.title}
          </h1>
          <p className="text-lg text-muted leading-relaxed mb-12">{c.intro}</p>

          <ul className="flex flex-col gap-5">
            {posts.map((p) => {
              const copy = p[lang];
              return (
                <li key={p.slug}>
                  <Link
                    href={`/${lang}/blog/${p.slug}`}
                    className="card card-hover block rounded-2xl p-6 sm:p-8 border border-border transition-colors hover:border-honey"
                  >
                    <p className="text-xs text-muted mb-3">
                      <time dateTime={p.published}>{formatDate(p.published, lang)}</time> · {c.minRead(p.readMinutes)}
                    </p>
                    <h2
                      className="text-xl sm:text-2xl font-bold text-foreground mb-3 leading-snug"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {copy.title}
                    </h2>
                    <p className="text-base text-muted leading-relaxed mb-4">{copy.excerpt}</p>
                    <span className="text-sm font-semibold text-honey">
                      {c.readMore} {lang === 'he' ? '←' : '→'}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </BlogShell>
  );
}
