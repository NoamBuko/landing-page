// Base URL used for canonical links, hreflang, OpenGraph/Twitter images and
// JSON-LD. Resolution order:
//   1. NEXT_PUBLIC_SITE_URL — set this to the real domain in production.
//   2. Vercel's production domain (stable across deploys).
//   3. Vercel's per-deployment URL (preview deploys, before a domain is set).
//   4. localhost for local dev.
// These VERCEL_* vars are provided automatically by Vercel at build/runtime.
function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return 'http://localhost:3000';
}

export const SITE_URL = resolveSiteUrl();

// Public profiles used for JSON-LD `sameAs` — these tie the site to EnBee's
// other profiles (Google, Instagram, LinkedIn page). Add full URLs as
// they go live (e.g. 'https://www.linkedin.com/in/...', 'https://github.com/...').
export const PROFILES: string[] = [];

// Google Business Profile: the hero's star rating links here.
export const GOOGLE_PROFILE_URL = 'https://maps.google.com/?cid=6588228576505400440';

// Phone number, reused from the WhatsApp number (international format, no +,
// e.g. 972501234567). PHONE_TEL feeds tel: links; PHONE_DISPLAY is the local
// Israeli format shown on the page (050-123-4567).
const PHONE_INTL = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

export const PHONE_TEL = PHONE_INTL ? `+${PHONE_INTL}` : undefined;

export const PHONE_DISPLAY = PHONE_INTL
  ? PHONE_INTL.replace(/^972(\d{2})(\d{3})(\d{4})$/, '0$1-$2-$3')
  : undefined;

// Contact email (contact section, footer, JSON-LD). Only an @enbee.co.il
// address is shown, so the old noambukobza.com address stays hidden until
// NEXT_PUBLIC_EMAIL is switched to the new domain.
const EMAIL_RAW = process.env.NEXT_PUBLIC_EMAIL;

export const EMAIL = EMAIL_RAW?.toLowerCase().endsWith('@enbee.co.il') ? EMAIL_RAW : undefined;

// Business details for the footer and the legal pages (privacy, terms, accessibility).
export const BUSINESS_NAME = 'EnBee';

export const BUSINESS_ADDRESS = {
  he: 'שד׳ כרמי גת 6, קריית גת',
  en: '6 Karmei Gat Blvd, Kiryat Gat',
} as const;

// The עוסק / company number. Shown in the footer and the terms once NEXT_PUBLIC_BUSINESS_ID is set.
export const BUSINESS_ID = process.env.NEXT_PUBLIC_BUSINESS_ID || undefined;

// The accessibility coordinator named in the accessibility statement.
export const ACCESSIBILITY_CONTACT = { he: 'נועם', en: 'Noam' } as const;

// The date the legal pages were last reviewed. Update it whenever their text changes.
export const LEGAL_UPDATED = { he: 'דצמבר 2026', en: 'December 2026' } as const;
