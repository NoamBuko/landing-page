import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const alt = 'EnBee — Websites & Google Business';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'he' }];
}

// On-brand share card reproducing the site's nav brand lockup at full
// resolution: the EnBee mark (public/logo.svg) + "EnBee" / "WEBSITES & GOOGLE".
// Uses the site's own fonts — Space Grotesk (display) for the name and DM Sans
// for the subtitle. Kept in Latin so it renders without a Hebrew font, while
// the per-locale og:title/description carry the language.
export default async function Image() {
  const [spaceGrotesk, dmSans] = await Promise.all([
    readFile(join(process.cwd(), 'assets/fonts/SpaceGrotesk-Bold.ttf')),
    readFile(join(process.cwd(), 'assets/fonts/DMSans-Medium.ttf')),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '44px',
          background: '#f7f4ec',
        }}
      >
        <svg width="160" height="160" viewBox="0 0 40 40">
          <rect width="40" height="40" rx="10" ry="10" fill="#0b1220" />
          <path
            d="M20 8.6 29.9 14.3V25.7L20 31.4 10.1 25.7V14.3Z"
            fill="#f5b82e"
            stroke="#f5b82e"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M13.6 23.6 18 19.2 21 21.7 26.1 16.6M22.9 16.6H26.1V19.8"
            fill="none"
            stroke="#0b1220"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontFamily: 'Space Grotesk',
              fontSize: '96px',
              fontWeight: 700,
              color: '#0b1220',
              lineHeight: 1.1,
            }}
          >
            En<span style={{ color: '#b47a00' }}>Bee</span>
          </div>
          <div
            style={{
              display: 'flex',
              fontFamily: 'DM Sans',
              fontSize: '40px',
              letterSpacing: '8px',
              color: '#b47a00',
              fontWeight: 500,
            }}
          >
            WEBSITES &amp; GOOGLE
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Space Grotesk', data: spaceGrotesk, style: 'normal', weight: 700 },
        { name: 'DM Sans', data: dmSans, style: 'normal', weight: 500 },
      ],
    },
  );
}
