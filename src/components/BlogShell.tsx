import Link from 'next/link';
import { t, type Lang } from '@/lib/translations';
import { BLOG_COPY } from '@/lib/blog';
import Contact from './Contact';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';

// Frame for the blog pages: a simple header, the page content, the site's contact
// section (id="contact", so every "Contact us" button on the page jumps there), and the footer.
export default function BlogShell({
  lang,
  switchHref,
  children,
}: {
  lang: Lang;
  // The same page in the other language
  switchHref: string;
  children: React.ReactNode;
}) {
  const c = BLOG_COPY[lang];
  const otherLang = lang === 'he' ? 'en' : 'he';

  return (
    <div className="min-h-dvh flex flex-col">
      <header className="px-4 sm:px-[5vw] py-5 border-b border-border">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
          <Link href={`/${lang}`} className="inline-flex items-center gap-2.5" aria-label={c.backHome}>
            <img src="/logo.svg" alt="" width={40} height={40} className="w-10 h-10 shrink-0 rounded-[0.6rem]" />
            <span className="text-lg font-bold leading-tight tracking-tight text-foreground" style={{ fontFamily: 'var(--font-brand)' }}>
              En<span className="text-honey">Bee</span>
            </span>
          </Link>
          <nav className="flex items-center gap-2 sm:gap-3">
            <Link
              href={`/${lang}/blog`}
              className="hidden sm:inline text-sm font-medium text-muted hover:text-foreground transition-colors px-2"
            >
              {c.label}
            </Link>
            <Link
              href={switchHref}
              hrefLang={otherLang}
              lang={otherLang}
              className="text-sm font-medium text-foreground px-4 py-2 rounded-full border border-border bg-surface transition-colors hover:border-honey"
            >
              {c.switchLabel}
            </Link>
            <a
              href="#contact"
              className="text-sm font-semibold whitespace-nowrap px-4 py-2 rounded-full bg-honey text-hero-dark transition-opacity hover:opacity-90"
            >
              {c.contactCta}
            </a>
          </nav>
        </div>
      </header>

      <main id="main" className="flex-1">
        {children}
        <Contact translations={t[lang]} lang={lang} />
      </main>

      <Footer translations={t[lang]} />
      <WhatsAppButton lang={lang} />
    </div>
  );
}
