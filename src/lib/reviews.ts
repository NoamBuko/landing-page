// Client reviews shown in the Reviews section, under "Our work".
// The section is hidden while this list is empty.
// Only add real reviews, copied word for word from Google (or a WhatsApp message the client
// agreed to share). `original` is the language the client wrote in; the other language is
// Google's own translation of it, shown with a "translated by Google" note. Never reword either.
type Localized = { he: string; en: string };

export interface Review {
  name: Localized;
  business?: Localized;
  text: Localized;
  original: 'he' | 'en';
  source: 'google' | 'whatsapp';
}

export const REVIEWS: Review[] = [
  {
    name: { he: 'אייר קור', en: 'AirCor' },
    business: { he: 'מיזוג אוויר ושיפוצים', en: 'Air conditioning & renovations' },
    text: {
      he: 'אתר מעולה, בעברית ובאנגלית. נועם עשה הכל, מהטקסטים ועד העיצוב, מהר ובלי כאב ראש. ממליצים בחום.',
      en: 'Excellent website, in Hebrew and English. Noam did everything, from the texts to the design, quickly and without a headache. Highly recommended.',
    },
    original: 'he',
    source: 'google',
  },
  {
    name: { he: 'פרי הדר', en: 'Pri Hadar' },
    business: { he: 'מגשי פירות', en: 'Fruit platters' },
    text: {
      he: 'נועם בנה מערכת ניהול לעסק שלי. הוא עבד איתי על כל פרט בסבלנות. כשהיה צריך לתקן או לשנות דברים הוא עשה זאת במקצועיות. זה חוסך לי שעות עבודה בכל שבוע. מומלץ מאוד.',
      en: 'Noam built a management system for my business. He worked with me on every detail with patience. When things had to be revised or changed he did it with professionalism. It saves me hours of work every week. Highly recommended.',
    },
    original: 'en',
    source: 'google',
  },
  {
    name: { he: 'מוזס פרגולות', en: 'Mozes Pergolas' },
    business: { he: 'פרגולות ודקים', en: 'Pergolas & decks' },
    text: {
      he: 'וואו נועם פצצה מהלכת\nאיזה שרות מטורף ומקצועי\nפשוט כיף לעבוד איתו',
      en: "Wow Noam is a walking bomb\nWhat a crazy and professional service\nIt's just fun to work with him",
    },
    original: 'he',
    source: 'google',
  },
];
