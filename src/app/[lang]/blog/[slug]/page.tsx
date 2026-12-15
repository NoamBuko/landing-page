import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { type Lang } from '@/lib/translations';
import { SITE_URL } from '@/lib/site';
import { BLOG_COPY, POSTS, formatDate, getPost, type Block, type PostCopy } from '@/lib/blog';
import BlogShell from '@/components/BlogShell';
import GbpMockup from '@/components/GbpMockups';

type Props = { params: Promise<{ lang: string; slug: string }> };

// Only the posts in POSTS exist; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return (['he', 'en'] as const).flatMap((lang) => POSTS.map((p) => ({ lang, slug: p.slug })));
}

function toLang(lang: string): Lang | null {
  return lang === 'en' || lang === 'he' ? lang : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: l, slug } = await params;
  const lang = toLang(l);
  const post = getPost(slug);
  if (!lang || !post) return {};
  const copy = post[lang];
  const title = `${copy.title} | EnBee`;
  const url = `/${lang}/blog/${slug}`;
  return {
    title,
    description: copy.metaDescription,
    alternates: {
      canonical: url,
      languages: { he: `/he/blog/${slug}`, en: `/en/blog/${slug}`, 'x-default': `/he/blog/${slug}` },
    },
    openGraph: {
      title,
      description: copy.metaDescription,
      url,
      type: 'article',
      publishedTime: post.published,
      images: `/${lang}/opengraph-image`,
    },
    twitter: { title, description: copy.metaDescription, images: `/${lang}/opengraph-image` },
  };
}

function BlockView({ b }: { b: Block }) {
  if (typeof b === 'string') {
    return <p className="text-base sm:text-lg text-muted leading-relaxed mb-4">{b}</p>;
  }
  return (
    <ul className="flex flex-col gap-2.5 mb-4">
      {b.list.map((item) => (
        <li key={item} className="flex gap-3 text-base sm:text-lg text-muted leading-relaxed">
          <span aria-hidden className="hex shrink-0 w-2 h-2.5 mt-[0.6rem] bg-honey" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

// The call-to-action box: jumps to the contact section at the bottom of the page.
function CtaBox({ cta }: { cta: PostCopy['cta'] }) {
  return (
    <aside className="my-12 rounded-2xl p-6 sm:p-8 bg-honey text-hero-dark">
      <h2 className="text-xl sm:text-2xl font-bold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
        {cta.h}
      </h2>
      <p className="text-base text-hero-dark/80 leading-relaxed mb-5">{cta.text}</p>
      <a
        href="#contact"
        className="inline-flex px-6 py-3 rounded-full text-sm font-semibold bg-hero-dark text-foreground transition-opacity hover:opacity-90"
      >
        {cta.button}
      </a>
    </aside>
  );
}

export default async function BlogPost({ params }: Props) {
  const { lang: l, slug } = await params;
  const lang = toLang(l);
  const post = getPost(slug);
  if (!lang || !post) notFound();
  const copy = post[lang];
  const c = BLOG_COPY[lang];

  // The CTA box sits after the middle section; the contact section itself follows the article.
  const ctaAfter = Math.floor(copy.sections.length / 2) - 1;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: copy.title,
    description: copy.metaDescription,
    datePublished: post.published,
    inLanguage: lang,
    mainEntityOfPage: `${SITE_URL}/${lang}/blog/${slug}`,
    author: { '@type': 'Organization', name: 'EnBee', url: SITE_URL },
    publisher: { '@id': `${SITE_URL}/#business`, '@type': 'Organization', name: 'EnBee', logo: `${SITE_URL}/logo.svg` },
  };

  return (
    <BlogShell lang={lang} switchHref={`/${lang === 'he' ? 'en' : 'he'}/blog/${slug}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <article className="px-4 sm:px-[5vw] py-12 sm:py-16">
        <div className="max-w-3xl mx-auto">
          <Link href={`/${lang}/blog`} className="inline-flex text-sm font-semibold text-honey hover:underline underline-offset-4 mb-8">
            {lang === 'he' ? '→ ' : '← '}
            {c.allPosts}
          </Link>
          <h1
            className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground mb-4 leading-tight"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {copy.title}
          </h1>
          <p className="text-sm text-muted mb-8">
            <time dateTime={post.published}>{formatDate(post.published, lang)}</time> · {c.minRead(post.readMinutes)}
          </p>
          <p className="text-lg sm:text-xl text-foreground/90 leading-relaxed mb-10">{copy.intro}</p>

          {copy.sections.map((s, i) => (
            <div key={s.h}>
              <section className="mb-10">
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                  {s.h}
                </h2>
                {s.body.map((b, j) => (
                  <BlockView key={j} b={b} />
                ))}
                {s.figure && <GbpMockup id={s.figure} lang={lang} />}
              </section>
              {i === ctaAfter && <CtaBox cta={copy.cta} />}
            </div>
          ))}
        </div>
      </article>
    </BlogShell>
  );
}
