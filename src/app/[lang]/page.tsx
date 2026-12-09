import { notFound } from 'next/navigation';
import { t, type Lang } from '@/lib/translations';
import { SITE_URL, PROFILES, GOOGLE_PROFILE_URL, EMAIL } from '@/lib/site';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import HowItWorks from '@/components/HowItWorks';
import Services from '@/components/Services';
import Pricing from '@/components/Pricing';
import Solutions from '@/components/Solutions';
import Reviews from '@/components/Reviews';
import Work from '@/components/Work';
import About from '@/components/About';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'he' }];
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (lang !== 'en' && lang !== 'he') notFound();
  const locale = lang as Lang;
  const tr = t[locale];

  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const email = EMAIL;
  const url = `${SITE_URL}/${locale}`;

  const address = {
    '@type': 'PostalAddress',
    addressLocality: locale === 'he' ? 'בית שמש' : 'Beit Shemesh',
    addressRegion: locale === 'he' ? 'מחוז ירושלים' : 'Jerusalem District',
    addressCountry: 'IL',
  };
  const contact = {
    ...(email ? { email } : {}),
    ...(phone ? { telephone: `+${phone}` } : {}),
  };
  const sameAs = { sameAs: [GOOGLE_PROFILE_URL, ...PROFILES] };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE_URL}/#business`,
        name: 'EnBee',
        description: tr.meta.description,
        url,
        logo: `${SITE_URL}/logo.svg`,
        image: `${SITE_URL}/logo.svg`,
        // Service-area business: the base matches the Google Business Profile,
        // customers come from all of Israel.
        address,
        areaServed: { '@type': 'Country', name: locale === 'he' ? 'ישראל' : 'Israel' },
        availableLanguage: ['en', 'he'],
        // One package: website + Google Business Profile + basic SEO.
        // Launch price until 31.12.2026; after that, set price back to 3000 and drop priceValidUntil.
        makesOffer: {
          '@type': 'Offer',
          price: 2500,
          priceCurrency: 'ILS',
          priceValidUntil: '2026-12-31',
          priceSpecification: {
            '@type': 'PriceSpecification',
            price: 2500,
            priceCurrency: 'ILS',
            valueAddedTaxIncluded: true,
          },
          itemOffered: {
            '@type': 'Service',
            name:
              locale === 'he'
                ? 'בניית אתר לעסק, פרופיל עסקי בגוגל וקידום בסיסי'
                : 'Business website, Google Business Profile setup and basic SEO',
            serviceType: locale === 'he' ? 'בניית אתרים לעסקים' : 'Business website design',
            description: tr.services.items.map((it) => it.title).join(' · '),
            areaServed: { '@type': 'Country', name: locale === 'he' ? 'ישראל' : 'Israel' },
          },
        },
        ...contact,
        ...sameAs,
      },
      {
        '@type': 'FAQPage',
        mainEntity: tr.faq.items.map((it) => ({
          '@type': 'Question',
          name: it.q,
          acceptedAnswer: { '@type': 'Answer', text: it.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Nav translations={tr} lang={locale} />
      <main id="main">
        <Hero translations={tr} />
        {/* Proof first: the real client site comes right after the hero, then what the package includes */}
        <Work translations={tr} />
        <Reviews translations={tr} lang={locale} />
        <Services translations={tr} />
        <Pricing translations={tr} />
        <Solutions translations={tr} />
        <HowItWorks translations={tr} />
        <About translations={tr} />
        <FAQ translations={tr} />
        <Contact translations={tr} lang={locale} />
      </main>
      <Footer translations={tr} />
      <WhatsAppButton lang={locale} />
    </>
  );
}
