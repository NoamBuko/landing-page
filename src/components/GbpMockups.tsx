import { type Lang } from '@/lib/translations';
import { type MockupId } from '@/lib/blog';

// Illustrations for the Google Business Profile post: a phone showing local search
// results (map + three businesses) and a phone showing one business profile.
// Drawn in code, with made-up businesses, so they work in both languages and
// show no real people or businesses.

const COPY = {
  he: {
    query: 'חשמלאי באשדוד',
    caption: {
      'local-pack': 'ככה זה נראה בטלפון: מפה ושלושה עסקים, עם דירוג וכפתורי חיוג, לפני כל אתר.',
      profile: 'פרופיל עסקי מלא: דירוג, כפתורי חיוג, ניווט ואתר, שעות פתיחה, תמונות וביקורות.',
    },
    note: 'איור להמחשה. העסקים בדוגמה בדויים.',
    places: [
      { name: 'אור חשמל', rating: '4.9', count: '48', cat: 'חשמלאי', hours: 'סוגר ב‑19:00' },
      { name: 'י.ל. חשמל ותאורה', rating: '4.7', count: '31', cat: 'חשמלאי', hours: 'סוגר ב‑18:00' },
      { name: 'החשמלאי של העיר', rating: '4.5', count: '12', cat: 'קבלן חשמל', hours: 'סוגר ב‑17:00' },
    ],
    open: 'פתוח',
    call: 'התקשרו',
    directions: 'מסלול',
    website: 'אתר',
    share: 'שיתוף',
    profileName: 'אור חשמל',
    profileCat: 'חשמלאי באשדוד',
    area: 'נותן שירות באשדוד והסביבה',
    hoursLine: 'פתוח · סוגר ב‑19:00',
    photos: 'תמונות',
    reviews: 'ביקורות',
    reviewText: '"הגיע באותו יום, עבודה נקייה ומחיר הוגן. ממליץ!"',
    reviewer: 'לקוח, לפני שבוע',
  },
  en: {
    query: 'electrician in Ashdod',
    caption: {
      'local-pack': 'This is what people see on their phone: a map and three businesses, with ratings and call buttons, before any website.',
      profile: 'A complete profile: rating, call, directions and website buttons, opening hours, photos and reviews.',
    },
    note: 'Illustration. The businesses shown are made up.',
    places: [
      { name: 'Bright Spark Electric', rating: '4.9', count: '48', cat: 'Electrician', hours: 'Closes 7 PM' },
      { name: 'Levi Electric & Lighting', rating: '4.7', count: '31', cat: 'Electrician', hours: 'Closes 6 PM' },
      { name: 'City Electrical Co.', rating: '4.5', count: '12', cat: 'Electrical contractor', hours: 'Closes 5 PM' },
    ],
    open: 'Open',
    call: 'Call',
    directions: 'Directions',
    website: 'Website',
    share: 'Share',
    profileName: 'Bright Spark Electric',
    profileCat: 'Electrician in Ashdod',
    area: 'Serves Ashdod and nearby',
    hoursLine: 'Open · Closes 7 PM',
    photos: 'Photos',
    reviews: 'Reviews',
    reviewText: '"Came the same day, clean work and a fair price. Recommended!"',
    reviewer: 'Customer, a week ago',
  },
} as const;

const BLUE = '#1a73e8';

function Stars({ rating, count }: { rating: string; count?: string }) {
  return (
    <span className="inline-flex items-center gap-1 text-[13px] text-neutral-600" dir="ltr">
      <span className="text-neutral-800">{rating}</span>
      <span className="text-[#fbbc04] tracking-tight" aria-hidden>
        ★★★★★
      </span>
      {count && <span>({count})</span>}
    </span>
  );
}

const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
  </svg>
);
const DirIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M21.7 11.3l-9-9a1 1 0 0 0-1.4 0l-9 9a1 1 0 0 0 0 1.4l9 9a1 1 0 0 0 1.4 0l9-9a1 1 0 0 0 0-1.4zM14 14.5V12h-4v3H8v-4a1 1 0 0 1 1-1h5V7.5l3.5 3.5z" />
  </svg>
);
const WebIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
  </svg>
);
const ShareIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <circle cx="18" cy="5" r="2.5" />
    <circle cx="6" cy="12" r="2.5" />
    <circle cx="18" cy="19" r="2.5" />
    <path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4" />
  </svg>
);

function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[340px] rounded-[2.2rem] border-[10px] border-neutral-800 bg-white shadow-[0_30px_60px_-25px_rgb(0_0_0/0.7)] overflow-hidden">
      <div className="h-5 flex justify-center pt-1.5 bg-white">
        <span className="w-16 h-1.5 rounded-full bg-neutral-300" />
      </div>
      <div className="text-neutral-900 font-sans">{children}</div>
    </div>
  );
}

function SearchBar({ query }: { query: string }) {
  return (
    <div className="px-3 pb-3">
      <div className="flex items-center gap-2 rounded-full border border-neutral-200 shadow-sm px-4 py-2.5 text-[14px]">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5f6368" strokeWidth="2.2" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-4-4" />
        </svg>
        <span>{query}</span>
      </div>
    </div>
  );
}

function MapArt() {
  // A simple street map with three numbered pins
  const pins = [
    { x: 95, y: 62, n: 1 },
    { x: 205, y: 48, n: 2 },
    { x: 250, y: 105, n: 3 },
  ];
  return (
    <svg viewBox="0 0 320 150" className="block w-full h-auto" aria-hidden>
      <rect width="320" height="150" fill="#eef0f2" />
      <rect x="130" y="85" width="70" height="45" rx="6" fill="#cfe8d3" />
      <path d="M0 40 L320 25" stroke="#fff" strokeWidth="9" />
      <path d="M0 115 L320 95" stroke="#fff" strokeWidth="7" />
      <path d="M60 0 L110 150" stroke="#fff" strokeWidth="7" />
      <path d="M230 0 L215 150" stroke="#fde293" strokeWidth="9" />
      <path d="M0 80 L130 70" stroke="#fff" strokeWidth="4" />
      <path d="M270 0 L300 150" stroke="#fff" strokeWidth="4" />
      <path d="M290 60 Q310 70 320 90" stroke="#aecbfa" strokeWidth="14" fill="none" />
      {pins.map((p) => (
        <g key={p.n} transform={`translate(${p.x} ${p.y})`}>
          <path d="M0 0 C-11 -14 -11 -26 0 -28 C11 -26 11 -14 0 0Z" fill="#ea4335" stroke="#b31412" strokeWidth="1" />
          <text x="0" y="-16" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Arial, sans-serif">
            {p.n}
          </text>
        </g>
      ))}
    </svg>
  );
}

function ActionChip({ icon, label, primary }: { icon: React.ReactNode; label: string; primary?: boolean }) {
  return (
    <span
      className="inline-flex flex-col items-center gap-1 text-[11px] font-medium"
      style={{ color: BLUE }}
    >
      <span
        className="w-10 h-10 rounded-full flex items-center justify-center"
        style={primary ? { backgroundColor: BLUE, color: '#fff' } : { backgroundColor: '#e8f0fe' }}
      >
        {icon}
      </span>
      {label}
    </span>
  );
}

function LocalPack({ c }: { c: (typeof COPY)[Lang] }) {
  return (
    <Phone>
      <SearchBar query={c.query} />
      <MapArt />
      <ul className="divide-y divide-neutral-200">
        {c.places.map((p, i) => (
          <li key={p.name} className={`flex items-start justify-between gap-3 px-4 py-3 ${i === 0 ? 'bg-[#fef7e0]' : ''}`}>
            <div className="min-w-0">
              <p className="text-[15px] font-medium leading-snug text-[#1f1f1f]">
                {i + 1}. {p.name}
              </p>
              <Stars rating={p.rating} count={p.count} />
              <p className="text-[12px] text-neutral-600">{p.cat}</p>
              <p className="text-[12px]">
                <span className="text-[#188038]">{c.open}</span>
                <span className="text-neutral-600"> · {p.hours}</span>
              </p>
            </div>
            <div className="flex gap-2 shrink-0 pt-1">
              <span className="w-9 h-9 rounded-full flex items-center justify-center bg-[#e8f0fe]" style={{ color: BLUE }}>
                <DirIcon />
              </span>
              <span className="w-9 h-9 rounded-full flex items-center justify-center bg-[#e8f0fe]" style={{ color: BLUE }}>
                <PhoneIcon />
              </span>
            </div>
          </li>
        ))}
      </ul>
      <div className="h-6" />
    </Phone>
  );
}

function Profile({ c }: { c: (typeof COPY)[Lang] }) {
  return (
    <Phone>
      <SearchBar query={c.profileName} />
      {/* Photo strip */}
      <div className="grid grid-cols-3 gap-0.5 h-24">
        <div className="bg-gradient-to-br from-amber-300 to-orange-500" />
        <div className="bg-gradient-to-br from-sky-300 to-blue-600" />
        <div className="bg-gradient-to-br from-neutral-300 to-neutral-500" />
      </div>
      <div className="px-4 pt-3 pb-4">
        <p className="text-[20px] font-normal leading-tight">{c.profileName}</p>
        <Stars rating="4.9" count="48" />
        <p className="text-[13px] text-neutral-600">{c.profileCat}</p>
        <div className="flex justify-between mt-4 mb-4 px-1">
          <ActionChip icon={<PhoneIcon />} label={c.call} primary />
          <ActionChip icon={<DirIcon />} label={c.directions} />
          <ActionChip icon={<WebIcon />} label={c.website} />
          <ActionChip icon={<ShareIcon />} label={c.share} />
        </div>
        <div className="border-t border-neutral-200 pt-3 flex flex-col gap-1.5 text-[13px]">
          <p>
            <span className="text-[#188038]">{c.hoursLine.split(' · ')[0]}</span>
            <span className="text-neutral-700"> · {c.hoursLine.split(' · ')[1]}</span>
          </p>
          <p className="text-neutral-700">{c.area}</p>
          <p className="text-neutral-700" dir="ltr" style={{ textAlign: 'start' }}>
            050-000-0000
          </p>
        </div>
        <div className="border-t border-neutral-200 mt-3 pt-3">
          <p className="text-[14px] font-medium mb-1.5">{c.reviews}</p>
          <div className="rounded-xl bg-neutral-100 p-3">
            <span className="text-[#fbbc04] text-[13px]" aria-hidden>
              ★★★★★
            </span>
            <p className="text-[13px] text-neutral-800 leading-snug">{c.reviewText}</p>
            <p className="text-[11px] text-neutral-500 mt-1">{c.reviewer}</p>
          </div>
        </div>
      </div>
    </Phone>
  );
}

export default function GbpMockup({ id, lang }: { id: MockupId; lang: Lang }) {
  const c = COPY[lang];
  return (
    <figure className="my-10 rounded-3xl bg-surface-2 border border-border px-4 py-8 sm:px-8">
      {/* Screen readers get the caption; the drawing itself is decorative */}
      <div aria-hidden>{id === 'local-pack' ? <LocalPack c={c} /> : <Profile c={c} />}</div>
      <figcaption className="mt-6 text-center">
        <span className="block text-base text-foreground/90 leading-relaxed">{c.caption[id]}</span>
        <span className="block text-xs text-muted mt-1">{c.note}</span>
      </figcaption>
    </figure>
  );
}
