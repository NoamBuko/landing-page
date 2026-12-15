// Blog posts, in Hebrew and English. Each post is served at /[lang]/blog/[slug].
// To add a post: add an entry to POSTS. The index page, sitemap and static params pick it up.
import { type Lang } from './translations';

// A paragraph, or a bulleted list (same shape as the legal pages)
export type Block = string | { list: string[] };

// Illustrations drawn in code (src/components/GbpMockups.tsx), shown after a section's text
export type MockupId = 'local-pack' | 'profile';

export interface PostCopy {
  title: string;
  metaDescription: string;
  // One or two lines shown on the blog index
  excerpt: string;
  intro: string;
  sections: { h: string; body: Block[]; figure?: MockupId }[];
  // The call-to-action box in the middle of the post
  cta: { h: string; text: string; button: string };
}

export interface Post {
  slug: string;
  // ISO date (YYYY-MM-DD)
  published: string;
  readMinutes: number;
  he: PostCopy;
  en: PostCopy;
}

export const POSTS: Post[] = [
  {
    slug: 'google-business-profile',
    published: '2026-12-15',
    readMinutes: 5,
    he: {
      title: 'מה זה פרופיל עסקי בגוגל, ולמה הוא כל כך חשוב לעסק שלכם?',
      metaDescription:
        'מה זה פרופיל עסקי בגוגל (Google Business Profile), מה רואים בו, ולמה הוא אחד הדברים החשובים ביותר כדי שלקוחות באזור שלכם ימצאו אתכם ויתקשרו.',
      excerpt:
        'כשמישהו מחפש "חשמלאי באזור" או "מספרה קרוב אליי", התוצאה הראשונה שהוא רואה היא לא אתר. זה הפרופיל העסקי בגוגל. הנה מה שצריך לדעת.',
      intro:
        'כשמישהו מחפש בגוגל "אינסטלטור באשדוד" או "מסעדה קרוב אליי", הדבר הראשון שהוא רואה הוא בדרך כלל לא רשימת אתרים, אלא מפה עם שלושה עסקים, דירוג בכוכבים וכפתור "התקשרו". אלה פרופילים עסקיים בגוגל. אם העסק שלכם לא שם, הלקוח פשוט מתקשר למתחרה.',
      sections: [
        {
          h: 'מה זה בעצם פרופיל עסקי בגוגל?',
          figure: 'local-pack',
          body: [
            'פרופיל עסקי בגוגל (Google Business Profile, שנקרא בעבר Google My Business) הוא כרטיס חינמי של העסק שלכם, שמופיע בחיפוש של גוגל ובגוגל מפות. זה המקום שבו גוגל מציג ללקוחות את הפרטים החשובים: מה העסק עושה, איפה הוא נמצא או באיזה אזור הוא נותן שירות, מתי הוא פתוח ואיך יוצרים קשר.',
            'הפרופיל עצמו לא עולה כסף. מי שמנהל את העסק פותח אותו, מאמת מול גוגל שהעסק אמיתי, ומאותו רגע שולט במה שמופיע בו.',
          ],
        },
        {
          h: 'מה מופיע בפרופיל?',
          figure: 'profile',
          body: [
            {
              list: [
                'שם העסק, התחום והתיאור שלו.',
                'כתובת, או אזורי השירות לעסק שמגיע אל הלקוחות.',
                'מספר טלפון עם כפתור חיוג ישיר, וקישור לאתר.',
                'שעות פתיחה, כולל שעות מיוחדות בחגים.',
                'ביקורות ודירוג בכוכבים מלקוחות אמיתיים.',
                'תמונות של העסק, העבודות והצוות.',
                'שירותים ומחירים, ועדכונים ומבצעים שאתם מפרסמים.',
              ],
            },
          ],
        },
        {
          h: 'למה זה כל כך חשוב?',
          body: [
            'רוב האנשים שמחפשים שירות מקומי לא גוללים רחוק. הם מסתכלים על המפה ועל שלושת העסקים שמופיעים מתחתיה, משווים כוכבים ומתקשרים. הפרופיל העסקי הוא מה שמכניס אתכם לשם.',
            {
              list: [
                'לקוחות מוצאים אתכם בדיוק כשהם צריכים: מי שמחפש "טכנאי מזגנים" עכשיו, מוכן להזמין עכשיו.',
                'שיחה בלחיצה אחת: הלקוח רואה אתכם, לוחץ "התקשרו" ומדבר איתכם, בלי לחפש את המספר.',
                'אמון: ביקורות טובות ותמונות אמיתיות משכנעות לקוח חדש יותר מכל פרסומת.',
                'הופעה בגוגל מפות: לקוחות שמחפשים במפה, או מבקשים מהטלפון "עסק קרוב אליי", יגיעו אליכם.',
                'בחינם: זו אחת הדרכים הזולות ביותר להביא לקוחות חדשים, כי הפרופיל עצמו לא עולה כלום.',
              ],
            },
          ],
        },
        {
          h: 'מה קורה אם אין לכם פרופיל, או שהוא מוזנח?',
          body: [
            'לפעמים גוגל כבר יצר לעסק פרופיל לבד, עם פרטים חסרים או לא נכונים: טלפון ישן, שעות לא מעודכנות, בלי תמונות. לקוח שמגיע לפרופיל כזה ורואה שהעסק "סגור" או שאין מי שעונה, עובר הלאה.',
            'פרופיל בלי ביקורות ובלי תמונות נראה פחות אמין מפרופיל של מתחרה עם עשרים ביקורות חמות, גם אם השירות שלכם טוב יותר. ומי שאין לו פרופיל בכלל, פשוט לא מופיע במפה.',
          ],
        },
        {
          h: 'איך הופכים את הפרופיל לכלי שמביא לקוחות?',
          body: [
            {
              list: [
                'למלא הכול: תחום מדויק, תיאור ברור, שירותים, שעות ואזורי שירות.',
                'להעלות תמונות אמיתיות ולהוסיף חדשות מדי פעם.',
                'לבקש ביקורות מלקוחות מרוצים, ולענות לכל ביקורת, גם לשלילית.',
                'לקשר לאתר של העסק, כדי שמי שרוצה לדעת עוד ימצא הכול במקום אחד.',
                'לפרסם עדכונים ומבצעים, כדי שגוגל והלקוחות יראו שהעסק פעיל.',
              ],
            },
            'כשהפרופיל העסקי והאתר עובדים יחד, גוגל מבין טוב יותר מה אתם עושים ואיפה, והלקוחות מקבלים תמונה מלאה ובטוחים יותר להתקשר.',
          ],
        },
        {
          h: 'בשורה התחתונה',
          body: [
            'פרופיל עסקי בגוגל הוא החלון הראשון של העסק שלכם מול לקוחות חדשים. הוא חינמי, הוא מופיע לפני כל אתר, והוא מה שגורם לטלפון לצלצל. אם עוד לא פתחתם אחד, או שהוא לא מעודכן, זה הזמן לטפל בזה.',
          ],
        },
      ],
      cta: {
        h: 'רוצים שנטפל לכם בפרופיל?',
        text: 'אנחנו מקימים או משפרים את הפרופיל העסקי שלכם בגוגל, יחד עם אתר לעסק, כדי שימצאו אתכם ויתקשרו.',
        button: 'דברו איתנו',
      },
    },
    en: {
      title: 'What Is a Google Business Profile, and Why Does It Matter So Much?',
      metaDescription:
        'What a Google Business Profile is, what people see in it, and why it is one of the most important ways for local customers to find your business and call.',
      excerpt:
        'When someone searches "electrician near me", the first thing they see is not a website. It is a Google Business Profile. Here is what you need to know.',
      intro:
        'When someone searches Google for "plumber in Ashdod" or "restaurant near me", the first thing they usually see is not a list of websites. It is a map with three businesses, star ratings and a "Call" button. Those are Google Business Profiles. If your business is not there, the customer simply calls a competitor.',
      sections: [
        {
          h: 'What is a Google Business Profile?',
          figure: 'local-pack',
          body: [
            'A Google Business Profile (formerly Google My Business) is a free listing for your business that shows up in Google Search and Google Maps. It is where Google shows customers the key details: what the business does, where it is or which areas it serves, when it is open and how to get in touch.',
            'The profile itself costs nothing. The owner claims it, verifies with Google that the business is real, and from then on controls what appears in it.',
          ],
        },
        {
          h: 'What appears in the profile?',
          figure: 'profile',
          body: [
            {
              list: [
                'Business name, category and description.',
                'Address, or the service areas for a business that comes to its customers.',
                'Phone number with a one-tap call button, and a link to your website.',
                'Opening hours, including special holiday hours.',
                'Reviews and star ratings from real customers.',
                'Photos of the business, your work and your team.',
                'Services and prices, plus updates and offers you post.',
              ],
            },
          ],
        },
        {
          h: 'Why does it matter so much?',
          body: [
            "Most people looking for a local service don't scroll far. They look at the map and the three businesses below it, compare stars and call. Your Google Business Profile is what gets you in there.",
            {
              list: [
                'Customers find you right when they need you: someone searching "AC technician" right now is ready to book right now.',
                'One-tap calls: the customer sees you, taps "Call" and talks to you, without hunting for your number.',
                'Trust: good reviews and real photos convince a new customer more than any ad.',
                'Visibility on Google Maps: people who search the map, or ask their phone for a business nearby, find you.',
                "It's free: one of the cheapest ways to bring in new customers, because the profile itself costs nothing.",
              ],
            },
          ],
        },
        {
          h: "What if you don't have one, or it's neglected?",
          body: [
            'Sometimes Google has already created a profile for a business on its own, with missing or wrong details: an old phone number, outdated hours, no photos. A customer who lands on a profile like that and sees the business is "closed", or that nobody answers, moves on.',
            "A profile with no reviews and no photos looks less trustworthy than a competitor's with twenty glowing reviews, even if your service is better. And a business with no profile at all simply doesn't show up on the map.",
          ],
        },
        {
          h: 'How do you turn your profile into something that brings in customers?',
          body: [
            {
              list: [
                'Fill in everything: the right category, a clear description, services, hours and service areas.',
                'Upload real photos and add new ones from time to time.',
                'Ask happy customers for reviews, and reply to every review, including the negative ones.',
                'Link to your website, so people who want to know more find it all in one place.',
                'Post updates and offers, so Google and customers can see the business is active.',
              ],
            },
            'When your Google Business Profile and your website work together, Google better understands what you do and where, and customers get the full picture and feel more confident calling.',
          ],
        },
        {
          h: 'The bottom line',
          body: [
            "A Google Business Profile is your business's front window for new customers. It's free, it shows up before any website, and it's what makes the phone ring. If you haven't set one up yet, or it's out of date, now is the time to fix that.",
          ],
        },
      ],
      cta: {
        h: 'Want us to take care of your profile?',
        text: 'We set up or improve your Google Business Profile, together with a website for your business, so customers find you and call.',
        button: 'Talk to us',
      },
    },
  },
];

export const BLOG_COPY = {
  he: {
    label: 'בלוג',
    title: 'בלוג',
    metaTitle: 'בלוג | EnBee',
    metaDescription: 'טיפים והסברים לבעלי עסקים: אתרים, פרופיל עסקי בגוגל ואיך לקוחות מוצאים אתכם.',
    intro: 'הסברים פשוטים לבעלי עסקים על אתרים, גוגל ואיך לקוחות חדשים מוצאים אתכם.',
    readMore: 'לקריאה',
    minRead: (n: number) => `${n} דקות קריאה`,
    allPosts: 'כל הכתבות',
    backHome: 'חזרה לדף הבית',
    contactCta: 'צרו קשר',
    switchLabel: 'English',
  },
  en: {
    label: 'Blog',
    title: 'Blog',
    metaTitle: 'Blog | EnBee',
    metaDescription: 'Tips and explainers for business owners: websites, Google Business Profile and how customers find you.',
    intro: 'Plain-language explainers for business owners about websites, Google and how new customers find you.',
    readMore: 'Read',
    minRead: (n: number) => `${n} min read`,
    allPosts: 'All posts',
    backHome: 'Back to home',
    contactCta: 'Contact us',
    switchLabel: 'עברית',
  },
} as const;

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}

export function formatDate(iso: string, lang: Lang): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === 'he' ? 'he-IL' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jerusalem',
  });
}
