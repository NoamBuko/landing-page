import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DM_Sans, Heebo, Space_Grotesk } from 'next/font/google';
import '../globals.css';
import { t, type Lang } from '@/lib/translations';
import { SITE_URL } from '@/lib/site';
import { LEGAL_COPY } from '@/lib/legal';

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

// Heebo: Hebrew letters only. DM Sans and Space Grotesk have no Hebrew, so the browser
// falls through to Heebo for Hebrew text instead of each device's own system font.
const heebo = Heebo({
  subsets: ['hebrew'],
  variable: '--font-heebo',
  display: 'swap',
});

function toLocale(lang: string): Lang | null {
  return lang === 'en' || lang === 'he' ? lang : null;
}

export function generateStaticParams() {
  return [{ lang: 'he' }, { lang: 'en' }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = toLocale(lang);
  if (!locale) return {};

  const m = t[locale].meta;

  return {
    metadataBase: new URL(SITE_URL),
    title: m.title,
    description: m.description,
    alternates: {
      canonical: `/${locale}`,
      languages: { he: '/he', en: '/en', 'x-default': '/he' },
    },
    openGraph: {
      title: m.title,
      description: m.description,
      url: `/${locale}`,
      siteName: 'EnBee',
      locale: locale === 'he' ? 'he_IL' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: m.title,
      description: m.description,
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = toLocale(lang);
  if (!locale) notFound();

  return (
    <html
      lang={locale}
      dir={t[locale].dir}
      className={`${dmSans.variable} ${spaceGrotesk.variable} ${heebo.variable}`}
    >
      <body>
        {/* Skip link: the first thing a keyboard user reaches on every page */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-honey focus:text-hero-dark focus:font-semibold"
        >
          {LEGAL_COPY[locale].skip}
        </a>
        {children}
      </body>
    </html>
  );
}
