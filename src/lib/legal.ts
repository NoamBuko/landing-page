// Text of the legal pages: accessibility statement, privacy policy and terms of service.
// Written as a template that can be reused on client sites: business details come from site.ts.
import { type Lang } from './translations';
import {
  ACCESSIBILITY_CONTACT,
  BUSINESS_ADDRESS,
  BUSINESS_ID,
  BUSINESS_NAME,
  LEGAL_UPDATED,
  PHONE_DISPLAY,
} from './site';

export type LegalPage = 'accessibility' | 'privacy' | 'terms';
export const LEGAL_PAGES: LegalPage[] = ['accessibility', 'privacy', 'terms'];

// A paragraph, or a bulleted list
export type Block = string | { list: string[] };

export interface LegalDoc {
  title: string;
  metaDescription: string;
  intro: string;
  sections: { h: string; body: Block[] }[];
}

export const LEGAL_COPY = {
  he: {
    updated: 'עודכן לאחרונה:',
    backHome: 'חזרה לדף הבית',
    switchLabel: 'English',
    skip: 'דילוג לתוכן',
  },
  en: {
    updated: 'Last updated:',
    backHome: 'Back to home',
    switchLabel: 'עברית',
    skip: 'Skip to content',
  },
} as const;

export function getLegalDoc(page: LegalPage, lang: Lang): LegalDoc {
  const he = lang === 'he';
  const address = BUSINESS_ADDRESS[lang];
  const phone = PHONE_DISPLAY ?? '';
  const contactLine = he
    ? `טלפון ווואטסאפ: ${phone}. כתובת: ${address}.`
    : `Phone and WhatsApp: ${phone}. Address: ${address}.`;
  const idLine = BUSINESS_ID ? (he ? ` (עוסק מס׳ ${BUSINESS_ID})` : ` (business no. ${BUSINESS_ID})`) : '';

  if (page === 'accessibility') {
    return he
      ? {
          title: 'הצהרת נגישות',
          metaDescription: 'הצהרת הנגישות של אתר EnBee: מה עשינו כדי שהאתר יהיה נגיש, ואיך פונים לרכז הנגישות.',
          intro:
            'אנחנו ב‑EnBee רוצים שכל אחד ואחת יוכלו להשתמש באתר בקלות, כולל אנשים עם מוגבלות. האתר הותאם לפי תקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע״ג‑2013, ולפי התקן הישראלי ת״י 5568, המבוסס על הנחיות WCAG ברמה AA.',
          sections: [
            {
              h: 'מה עשינו באתר',
              body: [
                {
                  list: [
                    'אפשר לנווט בכל האתר במקלדת בלבד, עם סימון ברור של המקום שבו אתם נמצאים.',
                    'קישור "דילוג לתוכן" בתחילת כל עמוד.',
                    'ניגודיות צבעים מספקת בין הטקסט לרקע.',
                    'טקסט חלופי לתמונות שמעבירות מידע.',
                    'כותרות במבנה מסודר, כדי שקוראי מסך יוכלו לדלג בין חלקי העמוד.',
                    'לכל שדה בטפסים יש תווית, והודעות השגיאה מוקראות.',
                    'אפשר להגדיל את הטקסט עד 200% בלי שהתוכן ייחתך.',
                    'אם הפעלתם במכשיר את ההגדרה "הפחתת תנועה", האנימציות באתר כבויות.',
                    'האתר מותאם לטלפונים, לטאבלטים ולמחשבים.',
                  ],
                },
              ],
            },
            {
              h: 'מה עדיין לא מושלם',
              body: [
                'צילומי המסך של אתרים ומערכות שבנינו הם תמונות להמחשה. המידע שבהם מופיע גם בטקסט שלידם.',
                'קישורים לאתרים חיצוניים, כמו גוגל, וואטסאפ ואתרי לקוחות, מובילים לאתרים שאינם באחריותנו.',
                'אנחנו ממשיכים לבדוק ולשפר. אם נתקלתם במשהו שלא עובד, נשמח לדעת.',
              ],
            },
            {
              h: 'הסדרי נגישות בשירות',
              body: [
                'השירות שלנו ניתן מרחוק: בטלפון, בוואטסאפ ובשיחות וידאו, ואין קבלת קהל במשרד. אם נוח לכם יותר ערוץ אחר, ספרו לנו ונתאים את עצמנו.',
              ],
            },
            {
              h: 'רכז הנגישות',
              body: [
                `נתקלתם בבעיה, או שיש לכם הצעה לשיפור? פנו ל${ACCESSIBILITY_CONTACT.he}, רכז הנגישות שלנו. ${contactLine}`,
                'נחזור אליכם בהקדם, ולא יאוחר מ‑5 ימי עסקים.',
              ],
            },
          ],
        }
      : {
          title: 'Accessibility statement',
          metaDescription: "EnBee's accessibility statement: what we did to make the site accessible, and how to reach our accessibility coordinator.",
          intro:
            'At EnBee we want everyone to be able to use this site easily, including people with disabilities. The site follows the Israeli Equal Rights for Persons with Disabilities (Service Accessibility Adjustments) Regulations, 2013, and Israeli Standard 5568, which is based on the WCAG guidelines at level AA.',
          sections: [
            {
              h: 'What we did',
              body: [
                {
                  list: [
                    'The whole site works with a keyboard alone, with a clear marker showing where you are.',
                    'A "Skip to content" link at the top of every page.',
                    'Enough colour contrast between text and background.',
                    'Text alternatives for images that carry information.',
                    'A clear heading structure, so screen readers can jump between parts of the page.',
                    'Every form field has a label, and error messages are read out.',
                    'Text can be enlarged to 200% without content being cut off.',
                    'If your device is set to reduce motion, the animations on the site are turned off.',
                    'The site works on phones, tablets and computers.',
                  ],
                },
              ],
            },
            {
              h: 'What is not perfect yet',
              body: [
                'Screenshots of sites and systems we built are illustrations. The information in them is also given in the text next to them.',
                'Links to outside sites, such as Google, WhatsApp and client sites, lead to sites we are not responsible for.',
                "We keep testing and improving. If something doesn't work for you, we want to know.",
              ],
            },
            {
              h: 'Accessible service',
              body: [
                'We work remotely: by phone, WhatsApp and video calls, and we do not receive visitors at an office. If another channel works better for you, tell us and we will adjust.',
              ],
            },
            {
              h: 'Accessibility coordinator',
              body: [
                `Ran into a problem, or have a suggestion? Contact ${ACCESSIBILITY_CONTACT.en}, our accessibility coordinator. ${contactLine}`,
                'We will get back to you as soon as we can, and within 5 business days.',
              ],
            },
          ],
        };
  }

  if (page === 'privacy') {
    return he
      ? {
          title: 'מדיניות פרטיות',
          metaDescription: 'איזה מידע EnBee אוספת דרך האתר, למה, עם מי הוא משותף ואיך אפשר לעיין בו או למחוק אותו.',
          intro: `מדיניות זו מסבירה איזה מידע ${BUSINESS_NAME}${idLine} אוספת דרך האתר, מה אנחנו עושים איתו ומה הזכויות שלכם, לפי חוק הגנת הפרטיות, התשמ״א‑1981.`,
          sections: [
            {
              h: 'איזה מידע אנחנו אוספים',
              body: [
                {
                  list: [
                    'טופס יצירת הקשר: שם, מספר טלפון, והודעה אם בחרתם לכתוב.',
                    'שאלון הקמת האתר: שם, מספר טלפון, שם העסק והפרטים על העסק שבחרתם לשתף.',
                    'פניות בטלפון או בוואטסאפ: מה שבחרתם לספר לנו.',
                  ],
                },
                'אנחנו לא משתמשים בעוגיות מעקב או בכלי פרסום ואנליטיקס. חברת האחסון של האתר שומרת מידע טכני בסיסי, כמו כתובת IP וסוג הדפדפן, לצורך אבטחה ותפעול.',
              ],
            },
            {
              h: 'למה אנחנו משתמשים במידע',
              body: [
                'כדי לחזור אליכם, לתת לכם הצעת מחיר, לבנות את האתר שהזמנתם ולתת לכם שירות. אנחנו לא שולחים דיוור שיווקי ולא מוכרים מידע לאף אחד.',
              ],
            },
            {
              h: 'אתם לא חייבים למסור מידע',
              body: ['אין חובה חוקית למסור לנו את הפרטים, וכל מה שתמסרו נמסר בהסכמתכם. בלי שם ומספר טלפון לא נוכל לחזור אליכם.'],
            },
            {
              h: 'עם מי המידע משותף',
              body: [
                {
                  list: [
                    'Formspree: שירות הטפסים שמעביר אלינו את מה ששלחתם באתר.',
                    'Vercel: חברת האחסון של האתר.',
                    'WhatsApp (Meta): אם פניתם אלינו בוואטסאפ.',
                    'רשויות, אם החוק מחייב אותנו.',
                  ],
                },
                'חלק מהשירותים האלה שומרים מידע בשרתים מחוץ לישראל, בהתאם לתקנות הגנת הפרטיות (העברת מידע אל מאגרי מידע שמחוץ לגבולות המדינה).',
              ],
            },
            {
              h: 'כמה זמן אנחנו שומרים את המידע',
              body: [
                'פניות שלא הפכו לעבודה משותפת נמחקות תוך שנה. פרטי לקוחות נשמרים כל עוד אנחנו נותנים להם שירות, ולאחר מכן כמה שהחוק מחייב, למשל לצורכי מס.',
              ],
            },
            {
              h: 'אבטחת מידע',
              body: ['אנחנו נוקטים אמצעים סבירים כדי לשמור על המידע, ומאפשרים גישה אליו רק למי שצריך אותו כדי לתת לכם שירות.'],
            },
            {
              h: 'הזכויות שלכם',
              body: [
                'אתם רשאים לעיין במידע שיש לנו עליכם, ולבקש לתקן או למחוק אותו. פנו אלינו ונטפל בבקשה בהקדם.',
                contactLine,
              ],
            },
            {
              h: 'שינויים במדיניות',
              body: ['אם נשנה את המדיניות, הגרסה המעודכנת תופיע בעמוד זה עם תאריך העדכון.'],
            },
          ],
        }
      : {
          title: 'Privacy policy',
          metaDescription: 'What information EnBee collects through this site, why, who it is shared with, and how to see or delete it.',
          intro: `This policy explains what information ${BUSINESS_NAME}${idLine} collects through this site, what we do with it and what your rights are, under the Israeli Protection of Privacy Law, 1981.`,
          sections: [
            {
              h: 'What we collect',
              body: [
                {
                  list: [
                    'The contact form: your name, phone number, and a message if you choose to write one.',
                    'The website questionnaire: your name, phone number, business name and the details about your business you choose to share.',
                    'Calls and WhatsApp messages: whatever you choose to tell us.',
                  ],
                },
                'We do not use tracking cookies or advertising and analytics tools. Our hosting provider keeps basic technical information, such as IP address and browser type, for security and to run the site.',
              ],
            },
            {
              h: 'Why we use it',
              body: [
                'To get back to you, give you a quote, build the site you ordered and support you. We do not send marketing messages and we never sell information to anyone.',
              ],
            },
            {
              h: "You don't have to give us information",
              body: [
                "There is no legal obligation to give us your details, and anything you share is shared with your consent. Without a name and phone number we can't get back to you.",
              ],
            },
            {
              h: 'Who it is shared with',
              body: [
                {
                  list: [
                    'Formspree: the form service that delivers what you send on the site to us.',
                    'Vercel: our hosting provider.',
                    'WhatsApp (Meta): if you message us on WhatsApp.',
                    'Authorities, if the law requires it.',
                  ],
                },
                'Some of these services store information on servers outside Israel, in line with the Israeli privacy regulations on transferring data abroad.',
              ],
            },
            {
              h: 'How long we keep it',
              body: [
                "Enquiries that don't turn into a project are deleted within a year. Client details are kept while we provide the service, and after that for as long as the law requires, for example for tax purposes.",
              ],
            },
            {
              h: 'Security',
              body: ['We take reasonable measures to protect your information, and only people who need it to serve you can access it.'],
            },
            {
              h: 'Your rights',
              body: ['You may see the information we hold about you, and ask us to correct or delete it. Contact us and we will handle it promptly.', contactLine],
            },
            {
              h: 'Changes to this policy',
              body: ['If we change this policy, the updated version will appear on this page with the date it was updated.'],
            },
          ],
        };
  }

  // Terms of service
  return he
    ? {
        title: 'תנאי שימוש ושירות',
        metaDescription: 'תנאי השימוש באתר EnBee והתנאים לשירותי בניית אתר, פרופיל עסקי בגוגל ומסלולי התחזוקה.',
        intro: `האתר מופעל על ידי ${BUSINESS_NAME}${idLine}, ${address}. התנאים כתובים בלשון רבים ומתייחסים לכל המגדרים. השימוש באתר והזמנת שירות מאיתנו כפופים לתנאים אלה.`,
        sections: [
          {
            h: 'השירות',
            body: [
              'אנחנו בונים אתרים לעסקים, מקימים או משפרים פרופיל עסקי בגוגל ודואגים לקידום בסיסי. החבילה כוללת דומיין ואחסון לשנה הראשונה. ההיקף המדויק של כל עבודה מסוכם איתכם לפני שמתחילים.',
            ],
          },
          {
            h: 'מחירים ותשלום',
            body: [
              {
                list: [
                  'כל המחירים באתר כוללים מע״מ.',
                  'מחיר ההשקה, 2,500₪ במקום 3,000₪, בתוקף עד 31.12.2026.',
                  'חצי מהתשלום בתחילת העבודה, והשאר כשהאתר עולה לאוויר.',
                ],
              },
            ],
          },
          {
            h: 'זמנים ותיקונים',
            body: [
              'בדרך כלל האתר עולה לאוויר תוך שבוע עד שבועיים מהרגע שקיבלנו את הפרטים מכם. אימות פרופיל עסקי חדש תלוי בגוגל ועשוי להימשך עוד כמה ימים.',
              'לפני העלייה לאוויר תראו את האתר ותוכלו לבקש תיקונים, עד שאתם מרוצים, במסגרת ההיקף שסיכמנו. שינויים מהותיים מעבר להיקף יתומחרו בנפרד, ורק בהסכמתכם.',
            ],
          },
          {
            h: 'מסלולים חודשיים',
            body: [
              {
                list: [
                  'המסלולים (Basic, ‏Pro ו‑Max) אופציונליים. החודש הראשון בכל מסלול עלינו.',
                  'אפשר לשלם חודשי או שנתי. שינויים שלא נוצלו בחודש לא עוברים לחודש הבא.',
                  'שינוי קטן הוא עדכון של טקסט, תמונות, שעות פתיחה או מחירים, שלוקח עד כחצי שעה.',
                  'אפשר לבטל בכל עת בטלפון, בוואטסאפ או בכתב, בלי קנס. הביטול ייכנס לתוקף תוך 3 ימי עסקים, והחיוב ייפסק ממועד זה. בתשלום שנתי נחזיר את החלק היחסי על התקופה שנותרה.',
                  'אחרי השנה הראשונה אפשר גם להשאיר רק דומיין ואחסון ב‑350₪ לשנה, או לקבל את האתר ולהעביר אותו לכל מקום.',
                ],
              },
            ],
          },
          {
            h: 'ביטול עסקה',
            body: [
              'ביטול לפני שהתחלנו לעבוד: נחזיר את כל מה ששילמתם. לקוח שהוא צרכן כהגדרתו בחוק הגנת הצרכן, התשמ״א‑1981, רשאי לבטל את העסקה לפי הוראות החוק ותקנות הגנת הצרכן (ביטול עסקה), התשע״א‑2010.',
            ],
          },
          {
            h: 'בעלות',
            body: [
              'אחרי התשלום המלא, האתר, התוכן והדומיין שלכם. אם תרצו לעבור למקום אחר, נעביר לכם את הדומיין ואת קבצי האתר בחינם. אנחנו רשאים להציג את האתר בתיק העבודות שלנו, אלא אם תבקשו שלא.',
            ],
          },
          {
            h: 'התוכן שאתם מוסרים',
            body: [
              'אתם אחראים לכך שיש לכם זכות להשתמש בלוגו, בתמונות ובחומרים שאתם שולחים לנו, ושהפרטים על העסק נכונים. את הטקסטים אנחנו כותבים לפי המידע שמסרתם, ואתם מאשרים אותם לפני העלייה לאוויר.',
            ],
          },
          {
            h: 'גוגל וזמינות',
            body: [
              'אנחנו בונים את האתר והפרופיל כך שגוגל יוכל להבין אותם, אבל איננו יכולים להבטיח מיקום מסוים בתוצאות החיפוש, שנקבע על ידי גוגל. האתר מתארח אצל ספקים חיצוניים, ואיננו אחראים להפסקות שירות שאינן בשליטתנו.',
            ],
          },
          {
            h: 'הגבלת אחריות',
            body: ['ככל שהחוק מתיר, האחריות שלנו מוגבלת לסכום ששילמתם עבור השירות.'],
          },
          {
            h: 'פרטיות ונגישות',
            body: ['המידע שאתם מוסרים לנו מטופל לפי מדיניות הפרטיות שלנו. פרטים על נגישות האתר מופיעים בהצהרת הנגישות.'],
          },
          {
            h: 'דין ושיפוט',
            body: ['על התנאים חלים דיני מדינת ישראל, וסמכות השיפוט נתונה לבתי המשפט המוסמכים במחוז הדרום.'],
          },
          {
            h: 'יצירת קשר',
            body: [contactLine],
          },
        ],
      }
    : {
        title: 'Terms of service',
        metaDescription: "Terms of use for EnBee's site and terms for our website, Google Business profile and maintenance plan services.",
        intro: `This site is run by ${BUSINESS_NAME}${idLine}, ${address}. Using this site and ordering a service from us are subject to these terms.`,
        sections: [
          {
            h: 'The service',
            body: [
              'We build websites for businesses, set up or improve Google Business profiles and take care of basic SEO. The package includes domain and hosting for the first year. The exact scope of each project is agreed with you before we start.',
            ],
          },
          {
            h: 'Prices and payment',
            body: [
              {
                list: [
                  'All prices on the site include VAT.',
                  'The launch price, 2,500₪ instead of 3,000₪, is valid until 31.12.2026.',
                  'Half is paid when we start, and the rest when the site goes live.',
                ],
              },
            ],
          },
          {
            h: 'Timing and changes',
            body: [
              'Sites usually go live within 1–2 weeks of receiving your details. Verifying a new Google Business profile depends on Google and can take a few more days.',
              "Before launch you see the site and can ask for changes until you're happy, within the agreed scope. Major changes beyond the scope are priced separately, and only with your agreement.",
            ],
          },
          {
            h: 'Monthly plans',
            body: [
              {
                list: [
                  'The plans (Basic, Pro and Max) are optional. The first month of every plan is free.',
                  "You can pay monthly or yearly. Unused changes don't carry over to the next month.",
                  'A small change is an update to text, photos, opening hours or prices that takes up to about 30 minutes.',
                  'You can cancel anytime by phone, WhatsApp or in writing, with no fee. Cancellation takes effect within 3 business days, and billing stops from then. On a yearly plan we refund the unused part.',
                  'After the first year you can also keep just domain and hosting for 350₪ a year, or take your site and move it anywhere.',
                ],
              },
            ],
          },
          {
            h: 'Cancelling an order',
            body: [
              'If you cancel before we start working, we refund everything you paid. A customer who is a consumer under the Israeli Consumer Protection Law, 1981, may cancel in line with that law and the Consumer Protection (Cancellation of Transaction) Regulations, 2010.',
            ],
          },
          {
            h: 'Ownership',
            body: [
              'Once paid in full, the site, its content and the domain are yours. If you want to move, we hand over the domain and the site files for free. We may show the site in our portfolio unless you ask us not to.',
            ],
          },
          {
            h: 'Content you provide',
            body: [
              'You are responsible for having the right to use the logo, photos and materials you send us, and for the details about your business being correct. We write the text based on what you tell us, and you approve it before launch.',
            ],
          },
          {
            h: 'Google and availability',
            body: [
              "We build your site and profile so Google can understand them, but we can't guarantee a particular position in search results, which Google decides. The site is hosted by outside providers, and we are not responsible for outages beyond our control.",
            ],
          },
          {
            h: 'Limitation of liability',
            body: ['As far as the law allows, our liability is limited to the amount you paid for the service.'],
          },
          {
            h: 'Privacy and accessibility',
            body: ['Information you give us is handled under our privacy policy. Details on the accessibility of this site are in our accessibility statement.'],
          },
          {
            h: 'Governing law',
            body: ['These terms are governed by the laws of the State of Israel, and the competent courts of the Southern District have jurisdiction.'],
          },
          {
            h: 'Contact',
            body: [contactLine],
          },
        ],
      };
}
