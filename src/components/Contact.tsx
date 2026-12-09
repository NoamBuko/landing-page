'use client';
import { useState } from 'react';
import { type Lang, type Translations } from '@/lib/translations';
import { EMAIL, PHONE_DISPLAY, PHONE_TEL } from '@/lib/site';

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
import Reveal from './Reveal';

interface Props {
  translations: Translations;
  lang: Lang;
}

type FormState = 'idle' | 'loading' | 'success' | 'error';

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

const PhoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.096.54 4.067 1.484 5.787L0 24l6.376-1.453A11.944 11.944 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.007-1.369l-.36-.213-3.727.85.865-3.634-.234-.373A9.818 9.818 0 0 1 2.182 12C2.182 6.578 6.578 2.182 12 2.182S21.818 6.578 21.818 12 17.422 21.818 12 21.818z" />
  </svg>
);

export default function Contact({ translations: t, lang }: Props) {
  const ct = t.contact;
  const [state, setState] = useState<FormState>('idle');
  const [form, setForm] = useState({ name: '', phone: '', msg: '', gotcha: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState('loading');

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: form.name, phone: form.phone, message: form.msg, _gotcha: form.gotcha }),
        signal: controller.signal,
      });
      if (res.ok) {
        setState('success');
      } else {
        setState('error');
      }
    } catch {
      setState('error');
    } finally {
      clearTimeout(timeout);
    }
  };

  const inputClass =
    'w-full px-4 py-3 rounded-xl border border-border bg-background text-base text-foreground placeholder:text-muted/70 focus:outline-none focus:border-honey focus:ring-4 focus:ring-honey/15 transition-colors';
  const labelClass = 'block text-xs font-medium text-foreground mb-1.5';

  return (
    <section id="contact" className="relative isolate overflow-hidden py-24 sm:py-28 px-[5vw] bg-honey">
      {/* The one honey section on the page: navy honeycomb texture, navy heading, navy form card */}
      <div aria-hidden className="honeycomb honeycomb-navy absolute inset-0 -z-10" />

      <Reveal>
        <div className="max-w-2xl mx-auto text-center mb-10 text-hero-dark">
          <p
            className="section-label text-xs font-bold uppercase tracking-widest mb-4"
            style={{ color: 'var(--color-hero-dark)' }}
          >
            {ct.label}
          </p>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {ct.h2}
          </h2>
          <p className="text-lg text-hero-dark/75 leading-relaxed">{ct.sub}</p>
        </div>
      </Reveal>

      <div className="card max-w-2xl mx-auto rounded-3xl p-6 sm:p-10 shadow-[0_30px_80px_-30px_rgb(11_18_32/0.6)]">

        <Reveal delay={80}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(ct.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-sm font-semibold px-5 py-3 rounded-full text-hero-dark transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              <WhatsAppIcon />
              {ct.orWhatsapp}
            </a>
            {PHONE_TEL && (
              <a
                href={`tel:${PHONE_TEL}`}
                className="inline-flex items-center gap-2.5 text-sm font-semibold px-5 py-3 rounded-full text-foreground border border-border hover:border-accent transition-colors"
              >
                <PhoneIcon />
                {ct.orCall}
                <span dir="ltr" className="text-muted font-medium">{PHONE_DISPLAY}</span>
              </a>
            )}
          </div>
          <div className="flex items-center gap-3 mb-8">
            <hr className="flex-1 border-border" />
            <span className="text-xs text-muted">{lang === 'he' ? 'או' : 'or'}</span>
            <hr className="flex-1 border-border" />
          </div>
        </Reveal>

        <Reveal delay={140}>
          {state === 'success' ? (
            <div
              role="status"
              className="p-8 rounded-2xl border text-center"
              style={{ borderColor: 'var(--color-accent-light)', backgroundColor: 'var(--color-accent-light)' }}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                <svg width="22" height="22" fill="none" viewBox="0 0 22 22">
                  <path d="M4 11l5 5 9-9" stroke="var(--color-night)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3
                className="text-xl font-bold text-foreground mb-2"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {ct.successTitle}
              </h3>
              <p className="text-sm text-muted">{ct.successMsg}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Honeypot — hidden from real users; bots fill it and get discarded by Formspree */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={form.gotcha}
                onChange={(e) => setForm((f) => ({ ...f, gotcha: e.target.value }))}
                className="absolute w-px h-px p-0 -m-px overflow-hidden whitespace-nowrap border-0 opacity-0 [clip:rect(0,0,0,0)]"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className={labelClass}>{ct.nameLabel}</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder={ct.namePlaceholder}
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className={labelClass}>{ct.phoneLabel}</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    inputMode="tel"
                    placeholder={ct.phonePlaceholder}
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-msg" className={labelClass}>{ct.msgLabel}</label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  placeholder={ct.msgPlaceholder}
                  value={form.msg}
                  onChange={(e) => setForm((f) => ({ ...f, msg: e.target.value }))}
                  className={`${inputClass} resize-none`}
                />
              </div>

              {state === 'error' && (
                <p role="alert" className="text-sm text-red-400">{ct.errorMsg}</p>
              )}

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-1">
                <button
                  type="submit"
                  disabled={state === 'loading'}
                  className="w-full sm:w-auto px-6 py-3 rounded-full text-sm font-semibold bg-foreground text-hero-dark transition-opacity hover:opacity-90 disabled:opacity-60"
                >
                  {state === 'loading' ? '...' : ct.submitBtn}
                </button>
                <p className="text-base font-medium text-muted">{ct.noCommit}</p>
              </div>

              {/* The notice the privacy law asks for where details are collected */}
              <p className="text-xs text-muted">
                {ct.privacyNote}{' '}
                <a href={ct.privacyHref} className="underline underline-offset-2 hover:text-foreground">
                  {ct.privacyLink}
                </a>
              </p>
            </form>
          )}
        </Reveal>

        {EMAIL && (
          <Reveal delay={180}>
            <p className="text-sm text-muted text-center mt-8">
              {ct.emailPrefix}{' '}
              <a
                href={`mailto:${EMAIL}`}
                className="font-medium underline underline-offset-4 transition-opacity hover:opacity-80"
                style={{ color: 'var(--color-accent-ink)' }}
              >
                {EMAIL}
              </a>
            </p>
          </Reveal>
        )}

      </div>
    </section>
  );
}
