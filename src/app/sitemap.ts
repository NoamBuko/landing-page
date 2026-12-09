import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { LEGAL_PAGES } from '@/lib/legal';

// Served at /sitemap.xml. Lists both locale homepages with hreflang
// alternates so crawlers understand they are the same page in he/en.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const languages = {
    en: `${SITE_URL}/en`,
    he: `${SITE_URL}/he`,
    'x-default': `${SITE_URL}/he`,
  };

  const home: MetadataRoute.Sitemap = (['he', 'en'] as const).map((locale) => ({
    url: `${SITE_URL}/${locale}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 1,
    alternates: { languages },
  }));

  // The legal pages: accessibility statement, privacy policy, terms
  const legal: MetadataRoute.Sitemap = LEGAL_PAGES.flatMap((page) =>
    (['he', 'en'] as const).map((locale) => ({
      url: `${SITE_URL}/${locale}/${page}`,
      lastModified,
      changeFrequency: 'yearly' as const,
      priority: 0.3,
      alternates: { languages: { he: `${SITE_URL}/he/${page}`, en: `${SITE_URL}/en/${page}` } },
    })),
  );

  return [...home, ...legal];
}
