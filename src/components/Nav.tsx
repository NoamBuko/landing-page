'use client';
import { useEffect, useState } from 'react';
import { type Lang, type Translations } from '@/lib/translations';

interface Props {
  translations: Translations;
  lang: Lang;
}

export default function Nav({ translations: t, lang }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isHe = lang === 'he';
  // While the transparent nav sits over the dark hero, it switches to light text.
  const onDark = !scrolled && !menuOpen;

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const navLinks = [
    { label: t.nav.work, id: 'work' },
    { label: t.nav.pricing, id: 'pricing' },
    { label: t.nav.process, id: 'process' },
    { label: t.nav.about, id: 'about' },
    { label: t.nav.faq, id: 'faq' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Launch offer strip: always visible, jumps to the pricing section */}
      <button
        onClick={() => scrollTo('pricing')}
        className="w-full h-9 flex items-center justify-center gap-2 px-[5vw] bg-honey text-hero-dark text-xs sm:text-sm font-semibold"
      >
        <span className="lg:hidden truncate">{t.launchBar.short}</span>
        <span className="hidden lg:inline truncate">{t.launchBar.full}</span>
        <span className="shrink-0 underline underline-offset-2">{t.launchBar.cta}</span>
      </button>
    <nav
      className={`relative flex items-center justify-between px-[5vw] h-20 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-background/80 backdrop-blur-xl border-b border-border'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Logo */}
      <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2.5">
        {/* EnBee mark: a little smaller on phones */}
        <img src="/mark.svg" alt="EnBee" width={44} height={50} className="w-9 h-[41px] md:w-11 md:h-[50px] shrink-0" />
        <span className="flex flex-col items-start">
          <span
            className={`text-lg font-bold leading-tight tracking-tight whitespace-nowrap ${onDark ? 'text-foreground' : 'text-foreground'}`}
            style={{ fontFamily: 'var(--font-brand)' }}
          >
            En<span className={onDark ? 'text-honey' : 'text-honey-deep'}>Bee</span>
          </span>
          <span className={`text-xs font-medium uppercase tracking-widest whitespace-nowrap ${onDark ? 'text-honey' : 'text-accent-ink'}`}>
            {isHe ? 'אתרים וגוגל לעסקים' : 'Websites & Google'}
          </span>
        </span>
      </button>

      {/* Desktop nav: links centered in the bar, language toggle and CTA at the end */}
      <div className="hidden xl:flex items-center gap-7 absolute left-1/2 -translate-x-1/2">
        {navLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => scrollTo(link.id)}
            className={`text-base font-medium whitespace-nowrap transition-colors ${onDark ? 'text-foreground/75 hover:text-foreground' : 'text-muted hover:text-foreground'}`}
          >
            {link.label}
          </button>
        ))}
        {/* The blog is its own page, so a link rather than a scroll button */}
        <a
          href={`/${lang}/blog`}
          className={`text-base font-medium whitespace-nowrap transition-colors ${onDark ? 'text-foreground/75 hover:text-foreground' : 'text-muted hover:text-foreground'}`}
        >
          {t.nav.blog}
        </a>
      </div>
      <div className="hidden xl:flex items-center gap-4">
        <LangToggle lang={lang} onDark={onDark} />
        <button
          onClick={() => scrollTo('contact')}
          className="text-base font-semibold whitespace-nowrap px-5 py-2.5 rounded-full bg-honey text-hero-dark transition-opacity hover:opacity-90"
        >
          {t.nav.cta}
        </button>
      </div>

      {/* Mobile controls */}
      <div className="flex xl:hidden items-center gap-2">
        <LangToggle lang={lang} onDark={onDark} />
        <button
          onClick={() => setMenuOpen((o) => !o)}
          className={`p-2 ${onDark ? 'text-foreground' : 'text-foreground'}`}
          aria-label={lang === 'he' ? 'תפריט' : 'Menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
              <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className={`absolute top-20 left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-border py-4 flex flex-col items-start px-[5vw] gap-4 xl:hidden`}
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="text-base font-medium text-foreground"
            >
              {link.label}
            </button>
          ))}
          <a href={`/${lang}/blog`} className="text-base font-medium text-foreground">
            {t.nav.blog}
          </a>
          <button
            onClick={() => scrollTo('contact')}
            className="text-sm font-medium text-hero-dark px-5 py-2.5 rounded-full mt-1"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            {t.nav.cta}
          </button>
        </div>
      )}
    </nav>
    </header>
  );
}

function LangToggle({ lang, onDark }: { lang: Lang; onDark: boolean }) {
  const isHe = lang === 'he';
  return (
    <a
      href={isHe ? '/en' : '/he'}
      className={`flex items-center gap-1.5 px-2 xl:px-3 py-1.5 rounded-full border text-xs font-medium transition-colors ${
        onDark ? 'border-foreground/25 text-foreground/80 hover:border-foreground hover:text-foreground' : 'border-border text-muted hover:border-accent hover:text-foreground'
      }`}
      aria-label={isHe ? 'Switch to English' : 'עבור לעברית'}
      lang={isHe ? 'en' : 'he'}
      hrefLang={isHe ? 'en' : 'he'}
    >
      <span className="text-lg xl:text-sm leading-none">{isHe ? '🇺🇸' : '🇮🇱'}</span>
      <span className="hidden xl:inline">{isHe ? 'EN' : 'עב'}</span>
    </a>
  );
}
