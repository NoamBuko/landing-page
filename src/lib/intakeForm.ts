import type { Lang } from '@/lib/translations';

// Client intake form shown at /he/start and /en/start. Answers are sent to
// Formspree (NEXT_PUBLIC_FORMSPREE_START_ID). `key` is the label you see in the
// Formspree inbox and CSV export; it stays in English for both languages so
// all submissions share the same columns.

type Localized = Record<Lang, string>;

interface BaseField {
  name: string;
  key: string;
  label: Localized;
  hint?: Localized;
  required: boolean;
}

export interface TextField extends BaseField {
  type: 'text' | 'tel' | 'textarea';
  autoComplete?: string;
  placeholder?: Localized;
}

export interface ChoiceField extends BaseField {
  type: 'radio' | 'checkbox';
  options: Localized[];
  allowOther?: boolean;
}

export type IntakeField = TextField | ChoiceField;

export function isChoiceField(field: IntakeField): field is ChoiceField {
  return field.type === 'radio' || field.type === 'checkbox';
}

export const OTHER_VALUE = '__other__';

export const intakeFields: IntakeField[] = [
  {
    name: 'name',
    key: 'Full name',
    type: 'text',
    label: { he: 'שם מלא', en: 'Full name' },
    required: true,
    autoComplete: 'name',
  },
  {
    name: 'phone',
    key: 'Phone',
    type: 'tel',
    label: { he: 'מספר טלפון', en: 'Phone number' },
    placeholder: { he: '050-000-0000', en: '050-000-0000' },
    required: true,
    autoComplete: 'tel',
  },
  {
    name: 'business',
    key: 'Business name',
    type: 'text',
    label: { he: 'שם העסק', en: 'Business name' },
    required: true,
    autoComplete: 'organization',
  },
  {
    name: 'about',
    key: 'What the business does',
    type: 'textarea',
    label: { he: 'מה העסק שלכם עושה?', en: 'What does your business do?' },
    hint: { he: 'משפט או שניים זה מספיק', en: 'A sentence or two is enough' },
    required: true,
  },
  {
    name: 'customers',
    key: 'Customers',
    type: 'textarea',
    label: { he: 'מי הלקוחות שלכם?', en: 'Who are your customers?' },
    hint: {
      he: 'למשל: בעלי עסקים קטנים, משפחות צעירות, אזור מסוים',
      en: 'For example: small business owners, young families, a specific area',
    },
    required: true,
  },
  {
    name: 'serviceArea',
    key: 'Service area',
    type: 'text',
    label: { he: 'באילו אזורים אתם נותנים שירות?', en: 'Which areas do you serve?' },
    hint: {
      he: 'למשל: בית שמש והסביבה, כל אזור ירושלים',
      en: 'For example: Beit Shemesh and nearby, the whole Jerusalem area',
    },
    required: true,
  },
  {
    name: 'services',
    key: 'Main services / products',
    type: 'textarea',
    label: { he: 'מה 3-4 השירותים / המוצרים העיקריים שלכם?', en: 'What are your 3–4 main services or products?' },
    required: true,
  },
  {
    name: 'unique',
    key: 'What sets them apart',
    type: 'textarea',
    label: {
      he: 'מה מייחד אתכם מהמתחרים? למה לקוחות בוחרים בכם?',
      en: 'What sets you apart from competitors? Why do customers choose you?',
    },
    required: true,
  },
  {
    name: 'goal',
    key: 'Page goal',
    type: 'checkbox',
    label: {
      he: 'מה המטרה העיקרית של הדף? מה תרצו שהגולשים יעשו?',
      en: 'What is the main goal of the page? What should visitors do?',
    },
    hint: { he: 'אפשר לבחור יותר מאחת', en: 'You can pick more than one' },
    options: [
      { he: 'יתקשרו אלינו', en: 'Call us' },
      { he: 'ישלחו לנו הודעה בוואטסאפ', en: 'Message us on WhatsApp' },
      { he: 'ישאירו פרטים', en: 'Leave their details' },
      { he: 'יקבעו תור / פגישה', en: 'Book an appointment / meeting' },
      { he: 'יקנו מוצר', en: 'Buy a product' },
    ],
    allowOther: true,
    required: true,
  },
  {
    name: 'details',
    key: 'Details to show on the page',
    type: 'textarea',
    label: { he: 'פרטים שיופיעו בדף', en: 'Details to show on the page' },
    hint: {
      he: 'טלפון, כתובת, אימייל, שעות פעילות, אינסטגרם / פייסבוק – מה שרלוונטי',
      en: "Phone, address, email, opening hours, Instagram / Facebook – whatever's relevant",
    },
    required: true,
  },
  {
    name: 'googleProfile',
    key: 'Google Business profile',
    type: 'radio',
    label: {
      he: 'יש לעסק פרופיל בגוגל (Google Business)?',
      en: 'Does the business have a Google Business profile?',
    },
    hint: {
      he: 'זה מה שמופיע בגוגל מפות כשמחפשים את העסק',
      en: 'This is what shows up on Google Maps when people search for you',
    },
    options: [
      { he: 'כן', en: 'Yes' },
      { he: 'לא', en: 'No' },
      { he: 'לא בטוחים', en: 'Not sure' },
    ],
    required: true,
  },
  {
    name: 'assets',
    key: 'Logo / brand / photos',
    type: 'radio',
    label: {
      he: 'יש לכם לוגו, צבעים של המותג או תמונות של העסק?',
      en: 'Do you have a logo, brand colors or photos of the business?',
    },
    options: [
      { he: 'כן, נשלח בוואטסאפ', en: "Yes, we'll send them on WhatsApp" },
      { he: 'חלק', en: 'Some of them' },
      { he: 'לא, נשמח לעזרה', en: "No, we'd love some help" },
    ],
    required: true,
  },
  {
    name: 'pageLanguage',
    key: 'Page language',
    type: 'radio',
    label: { he: 'באיזו שפה הדף צריך להיות?', en: 'Which language should the page be in?' },
    options: [
      { he: 'עברית', en: 'Hebrew' },
      { he: 'אנגלית', en: 'English' },
      { he: 'שתיהן', en: 'Both' },
    ],
    required: false,
  },
  {
    name: 'notes',
    key: 'Anything else',
    type: 'textarea',
    label: { he: 'יש משהו נוסף שחשוב שנדע?', en: 'Anything else we should know?' },
    required: false,
  },
];

export const intakeSteps: { title: Localized; sub: Localized; fields: string[] }[] = [
  {
    title: { he: 'קצת עליכם', en: 'About you' },
    sub: { he: 'כדי שנדע איך לחזור אליכם', en: 'So we know how to reach you' },
    fields: ['name', 'phone', 'business'],
  },
  {
    title: { he: 'העסק שלכם', en: 'Your business' },
    sub: { he: 'מכאן נכתוב את הטקסטים לדף', en: "This is what we'll write the page from" },
    fields: ['about', 'customers', 'serviceArea', 'services', 'unique'],
  },
  {
    title: { he: 'הדף שלכם', en: 'Your page' },
    sub: { he: 'עוד רגע מסיימים', en: 'Almost done' },
    fields: ['goal', 'details', 'googleProfile', 'assets', 'pageLanguage', 'notes'],
  },
];

export const intakeCopy = {
  he: {
    metaTitle: 'טופס היכרות – אתר לעסק שלכם | EnBee',
    metaDescription: 'כמה שאלות קצרות (כ-5 דקות) כדי שנוכל להתחיל לבנות את הגרסה הראשונה של האתר שלכם.',
    brandTag: 'אתרים וגוגל לעסקים',
    eyebrow: 'טופס היכרות',
    h1: 'אתר לעסק שלכם',
    intro: 'היי! כדי שנוכל להתחיל לבנות את הגרסה הראשונה של האתר שלכם, נשמח שתענו על כמה שאלות קצרות.',
    introNote: 'את הלוגו ותמונות של העסק שלחו לנו בוואטסאפ 🙂',
    duration: 'כ-5 דקות',
    switchLabel: 'English',
    stepOf: (n: number, total: number) => `שלב ${n} מתוך ${total}`,
    optional: 'לא חובה',
    other: 'אחר',
    otherPlaceholder: 'פרטו כאן',
    required: 'שדה חובה',
    pickOne: 'יש לבחור לפחות אפשרות אחת',
    fillOther: 'מה הכוונה ב"אחר"?',
    badPhone: 'נראה שחסרות ספרות במספר',
    back: 'חזרה',
    next: 'המשך',
    submit: 'שליחה',
    sending: 'שולח...',
    privacyNote: 'נשתמש בפרטים רק כדי לבנות את האתר ולחזור אליכם.',
    privacyLink: 'מדיניות פרטיות',
    privacyHref: '/he/privacy',
    error: 'משהו השתבש בשליחה. אפשר לנסות שוב או לכתוב לנו בוואטסאפ.',
    successTitle: 'תודה, קיבלנו!',
    successMsg: 'עכשיו נשאר רק לשלוח לנו את הלוגו והתמונות של העסק בוואטסאפ.',
    successCta: 'שליחה בוואטסאפ',
    whatsappMessage: 'היי, מילאתי את טופס ההיכרות. הנה הלוגו והתמונות של העסק 🙂',
    subject: (business: string) => `טופס היכרות חדש: ${business}`,
  },
  en: {
    metaTitle: 'Getting started – a website for your business | EnBee',
    metaDescription: 'A few short questions (about 5 minutes) so we can start building the first version of your website.',
    brandTag: 'Websites & Google',
    eyebrow: 'Getting started',
    h1: 'A website for your business',
    intro: "Hi! To start building the first version of your website, please answer a few short questions.",
    introNote: 'Send us your logo and photos of the business on WhatsApp 🙂',
    duration: 'About 5 minutes',
    switchLabel: 'עברית',
    stepOf: (n: number, total: number) => `Step ${n} of ${total}`,
    optional: 'Optional',
    other: 'Other',
    otherPlaceholder: 'Tell us more',
    required: 'This field is required',
    pickOne: 'Please pick at least one option',
    fillOther: 'What do you mean by "Other"?',
    badPhone: 'This number looks too short',
    back: 'Back',
    next: 'Continue',
    submit: 'Send',
    sending: 'Sending...',
    privacyNote: "We'll only use your details to build your site and get back to you.",
    privacyLink: 'Privacy policy',
    privacyHref: '/en/privacy',
    error: 'Something went wrong. Please try again or message us on WhatsApp.',
    successTitle: 'Thanks, got it!',
    successMsg: 'All that is left is to send us your logo and photos of the business on WhatsApp.',
    successCta: 'Send on WhatsApp',
    whatsappMessage: "Hi, I filled in the intake form. Here's my logo and photos of the business 🙂",
    subject: (business: string) => `New intake form: ${business}`,
  },
};
