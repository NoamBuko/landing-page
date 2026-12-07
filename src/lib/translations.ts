export type Lang = 'en' | 'he';


export const t = {
  en: {
    dir: 'ltr' as const,
    meta: {
      title: 'Websites & Google Business Setup for Businesses | EnBee',
      description:
        'Get found on Google and get more calls. We build your website, set up your Google Business profile and handle the basic SEO, for one fixed price with no mandatory monthly fees. Live in 1–2 weeks, anywhere in Israel.',
    },
    launchBar: {
      short: 'Launch offer: website + Google for 2,500₪',
      full: 'Launch offer: 500₪ off. Website + Google for 2,500₪ instead of 3,000₪, until 31.12.2026',
      cta: 'Details',
    },
    nav: {
      work: 'Our work',
      pricing: 'Pricing',
      process: 'How it works',
      about: 'About',
      faq: 'FAQ',
      contact: 'Contact',
      cta: 'Get in touch',
    },
    hero: {
      eyebrow: 'Website · Google Business · SEO',
      h1Lead: 'When people search for what you do, ',
      h1Accent: 'they find you.',
      sub: 'We build your website, set up your Google Business profile and take care of the basic SEO, so customers find you, trust you, and call.',
      cta1: 'Get your business found →',
      cta2: 'See our work',
      scrollCue: 'Scroll down',
      rating: '5.0 on Google',
      ratingLabel: 'Rated 5 out of 5 on Google. See our reviews',
      stats: ['2,500₪ launch price', 'Live in 1–2 weeks', 'No mandatory monthly fees'],
    },
    services: {
      label: 'What you get',
      h2: 'Everything your business needs to get found online.',
      items: [
        {
          icon: 'site',
          title: 'A website that sells',
          desc: 'A fast, mobile-friendly site with your services, your work and a clear way to call or message you. We write the text, design it and host it.',
        },
        {
          icon: 'maps',
          title: 'Your business on Google Maps',
          desc: 'We create your Google Business profile or improve the one you have: categories, service area, hours, photos and a link to your site. This is what people see when they search for a business near them.',
        },
        {
          icon: 'seo',
          title: 'Built for Google',
          desc: 'Basic SEO done right: the words your customers search for in the text, fast loading, and everything Google needs to read and understand your site.',
        },
      ],
      note: 'All three in one package, for one fixed price.',
    },
    pricing: {
      label: 'Pricing',
      h2: 'One fixed price. No surprises.',
      package: {
        badge: 'Launch offer',
        name: 'Website + Google',
        oldPrice: '3,000₪',
        price: '2,500₪',
        priceNote: 'one-time payment, VAT included',
        until: 'Launch price until 31.12.2026',
        items: [
          'A fast website, built for mobile',
          'Your Google Business profile, set up or improved',
          'Basic SEO, so Google understands your site',
          'Domain and hosting included for the first year',
          'Changes before launch until you love it',
        ],
        cta: 'I want the launch price →',
        fine: '50% to start, the rest when your site goes live.',
      },
      care: {
        badge: 'Optional',
        name: 'EnBee Pro',
        price: '199₪',
        per: '/ month',
        priceNote: 'or 1,990₪ a year · VAT included',
        promo: 'First month free',
        items: [
          'Domain and hosting renewed for you',
          'Up to 3 small changes a month',
          'A Google post every month',
          'Replies to your Google reviews',
          'A short monthly report on WhatsApp',
        ],
        fine: 'No commitment. Cancel anytime.',
      },
    },
    reviews: {
      label: 'What clients say',
      h2: 'Real reviews from real businesses.',
      googleCta: 'All reviews on Google →',
    },
    howItWorks: {
      label: 'How it works',
      h2: 'From one message to customers finding you.',
      steps: [
        {
          num: '01',
          title: 'Tell us about your business',
          desc: 'What you do, who your customers are, and what makes you different. A short chat is enough.',
        },
        {
          num: '02',
          title: 'We build everything',
          desc: "We write and design your website and set up your Google Business profile. You don't need to prepare anything.",
        },
        {
          num: '03',
          title: 'You give feedback',
          desc: 'You see everything before it goes live and tell us what to change until you love it.',
        },
        {
          num: '04',
          title: 'You go live',
          desc: "Your site goes online, your business shows up on Google, and people start reaching out. We're here if you need anything later.",
        },
      ],
    },
    work: {
      label: 'Our work',
      h2: 'Sites we built, live and working.',
      featured: {
        name: 'AirCor',
        tagline: 'Air conditioning & renovations · Beit Shemesh',
        points: [
          'One site, two businesses: visitors choose air conditioning or renovations and land on a page built just for that service.',
          'Hebrew and English, with the same quality in both.',
          'Built to get calls: call and WhatsApp buttons everywhere, plus a quote form that asks the right questions.',
          'Each page is set up for its own local Google search, like "air conditioning in Beit Shemesh".',
        ],
        liveCta: 'Visit the live site →',
        liveUrl: 'https://aircor.co.il/en',
        pagesLabel: 'Or jump to a page:',
        pages: [
          { label: 'Air conditioning', url: 'https://aircor.co.il/en/ac' },
          { label: 'Renovations', url: 'https://aircor.co.il/en/renovations' },
        ],
        videoLabel: 'Screen recording of the AirCor home page, choosing between air conditioning and renovations',
        acAlt: 'AirCor air conditioning page on a phone',
        renovationsAlt: 'AirCor renovations page on a phone',
      },
      more: {
        h3: 'Need more than a page?',
        desc: "We also build full systems, like Pri Hadar's online ordering and delivery management.",
        liveCta: 'Visit the live site →',
        liveUrl: 'https://prihadar.co.il',
        shotAlt: 'Pri Hadar admin dashboard',
      },
    },
    about: {
      label: 'Our team',
      intro: 'At EnBee you work directly with the people who build your site: no middlemen, no being passed from one rep to another.',
      members: [
        {
          name: 'Noam',
          role: 'Design & build',
          bio: 'A software developer with experience building products at startups. I design and build your site from scratch, from the first sketch to launch.',
          photo: '/noam-v3.jpg',
        },
        {
          name: 'Efrat',
          role: 'Client success & marketing',
          bio: "I'm with you from the first call until your site is live, making sure the way you show up online reflects exactly who you really are.",
          photo: '/efrat.jpg',
        },
      ],
    },
    faq: {
      label: 'FAQ',
      h2: 'Questions, answered.',
      items: [
        {
          q: "How much does it cost?",
          a: "Everything costs 3,000₪ including VAT, and during our launch it's 2,500₪ (until 31.12.2026): your website, your Google Business profile, basic SEO, and domain and hosting for the first year. It's a fixed price agreed before we start, so there are no surprises.",
        },
        {
          q: "How long does it take?",
          a: "Usually 1–2 weeks, from our first chat until your site is live. Google sometimes takes a few extra days to verify a new business profile.",
        },
        {
          q: "What do I need to prepare?",
          a: "Nothing. We write the text and take care of everything. If you have a logo or photos of your work, great. If not, that's fine too.",
        },
        {
          q: "What if I want changes?",
          a: "You see everything before it goes live and tell us what to change until you're happy with it. After launch, small changes are included in EnBee Pro, or just one message away.",
        },
        {
          q: "Are there any monthly costs?",
          a: "Nothing mandatory. Domain and hosting are included for the first year. After that you can choose EnBee Pro for 199₪ a month, or keep just domain and hosting for 350₪ a year.",
        },
        {
          q: "What is EnBee Pro?",
          a: "An optional monthly plan for 199₪ (or 1,990₪ a year) that keeps your site and Google profile working for you: domain and hosting, up to 3 small changes a month, a Google post every month, replies to your reviews and a short monthly report on WhatsApp. The first month is free, and you can cancel anytime.",
        },
        {
          q: "Will people find me on Google?",
          a: "That's the whole point. We set up your Google Business profile, which is what shows up on Google Maps and in \"near me\" searches, and we build your site so Google can read and understand it. Getting to the top takes time, and reviews from happy customers help a lot, so many businesses also run ads to start getting customers right away.",
        },
        {
          q: "I already have a Google Business profile. Is that a problem?",
          a: "Not at all. We'll improve the one you have: fix the details, add photos and services, and connect it to your new site.",
        },
        {
          q: "Do I own the site?",
          a: "Yes. The site, the domain and your Google Business profile are all yours. We host the site for you, and if you ever want to move it, we'll hand everything over.",
        },
        {
          q: "Can't I just build it myself with AI or Wix?",
          a: "You can. But you'd still need to write the text, design it, buy and connect a domain, set up hosting, create a Google Business profile and make sure Google can find you. With us you have one short chat and we handle everything. You also get a real person to call when you want a change.",
        },
      ],
    },
    contact: {
      label: 'Get in touch',
      h2: "Let's get your business found.",
      sub: "Leave your details and we'll call you back to hear about your business.",
      nameLabel: 'Your name',
      namePlaceholder: '',
      phoneLabel: 'Phone number',
      phonePlaceholder: '',
      msgLabel: 'Anything you want to add or ask? (optional)',
      msgPlaceholder: "A question, a detail, or whatever's on your mind...",
      submitBtn: 'Send message',
      orWhatsapp: 'Message us on WhatsApp',
      orCall: 'Call us',
      emailPrefix: 'Prefer email?',
      whatsappMessage: "Hi, I came from the EnBee website and I'd like to hear more.",
      noCommit: 'No commitment. Just a conversation.',
      successTitle: 'Message sent!',
      successMsg: "Thanks for reaching out. We'll get back to you shortly.",
      errorMsg: 'Something went wrong. Please try again or message us on WhatsApp.',
    },
    footer: {
      copyright: '© 2026 EnBee',
      location: 'All of Israel',
      tagline: 'Websites and Google Business for local businesses in Israel.',
      contactHeading: 'Contact',
      callAria: 'Call us',
    },
  },
  he: {
    dir: 'rtl' as const,
    meta: {
      title: 'בניית אתר לעסק + פרופיל עסקי בגוגל | EnBee',
      description:
        'שימצאו אתכם בגוגל ויתקשרו. אנחנו בונים לכם אתר, מקימים או משפרים את הפרופיל העסקי שלכם בגוגל ודואגים לקידום הבסיסי, במחיר קבוע ובלי תשלום חודשי חובה. באוויר תוך שבוע–שבועיים, בכל הארץ.',
    },
    launchBar: {
      short: 'מבצע השקה: אתר + גוגל ב‑2,500₪',
      full: 'מבצע השקה: 500₪ הנחה. אתר + גוגל ב‑2,500₪ במקום 3,000₪, עד 31.12.2026',
      cta: 'לפרטים',
    },
    nav: {
      work: 'העבודות שלנו',
      pricing: 'מחירים',
      process: 'איך זה עובד',
      about: 'אודות',
      faq: 'שאלות נפוצות',
      contact: 'צרו קשר',
      cta: 'דברו איתנו',
    },
    hero: {
      eyebrow: 'אתר · פרופיל בגוגל · קידום בסיסי',
      h1Lead: 'כשמחפשים את מה שאתם עושים, ',
      h1Accent: 'מוצאים אתכם.',
      sub: 'אנחנו בונים לכם אתר, מקימים או משפרים את הפרופיל העסקי שלכם בגוגל ודואגים לקידום הבסיסי, כדי שלקוחות ימצאו אתכם, יסמכו עליכם ויתקשרו.',
      cta1: 'אני רוצה שימצאו אותי ←',
      cta2: 'לעבודות שלנו',
      scrollCue: 'גללו למטה',
      rating: '5.0 בגוגל',
      ratingLabel: 'דירוג 5 מתוך 5 בגוגל. לביקורות שלנו',
      stats: ['2,500₪ במבצע השקה', 'באוויר תוך שבוע–שבועיים', 'בלי תשלום חודשי חובה'],
    },
    services: {
      label: 'מה מקבלים',
      h2: 'כל מה שהעסק שלכם צריך כדי שימצאו אותו באינטרנט.',
      items: [
        {
          icon: 'site',
          title: 'אתר שמביא לקוחות',
          desc: 'אתר מהיר ונוח בנייד, עם השירותים שלכם, העבודות שלכם ודרך ברורה להתקשר או לשלוח הודעה. אנחנו כותבים, מעצבים ומאחסנים.',
        },
        {
          icon: 'maps',
          title: 'העסק שלכם בגוגל מפות',
          desc: 'אנחנו מקימים לכם פרופיל עסקי בגוגל או משפרים את הקיים: קטגוריות, אזור שירות, שעות פעילות, תמונות וקישור לאתר. זה מה שאנשים רואים כשהם מחפשים עסק באזור שלהם.',
        },
        {
          icon: 'seo',
          title: 'בנוי בשביל גוגל',
          desc: 'קידום בסיסי שעשוי נכון: המילים שהלקוחות שלכם מחפשים, טעינה מהירה וכל מה שגוגל צריך כדי לקרוא ולהבין את האתר שלכם.',
        },
      ],
      note: 'שלושתם בחבילה אחת, במחיר אחד קבוע.',
    },
    pricing: {
      label: 'מחירים',
      h2: 'מחיר אחד קבוע. בלי הפתעות.',
      package: {
        badge: 'מבצע השקה',
        name: 'אתר + גוגל',
        oldPrice: '3,000₪',
        price: '2,500₪',
        priceNote: 'תשלום חד-פעמי, כולל מע״מ',
        until: 'מחיר השקה עד 31.12.2026',
        items: [
          'אתר מהיר שבנוי קודם כל לנייד',
          'הקמה או שיפור של הפרופיל העסקי בגוגל',
          'קידום בסיסי, כדי שגוגל יבין את האתר',
          'דומיין ואחסון כלולים בשנה הראשונה',
          'תיקונים לפני העלייה לאוויר, עד שאתם אוהבים',
        ],
        cta: 'אני רוצה את מחיר ההשקה ←',
        fine: 'חצי בהתחלה, והשאר כשהאתר עולה לאוויר.',
      },
      care: {
        badge: 'אופציונלי',
        name: 'EnBee Pro',
        price: '199₪',
        per: 'לחודש',
        priceNote: 'או 1,990₪ לשנה · כולל מע״מ',
        promo: 'החודש הראשון עלינו',
        items: [
          'חידוש דומיין ואחסון, בלי לחשוב על זה',
          'עד 3 שינויים קטנים בחודש',
          'פוסט בגוגל כל חודש',
          'מענה לביקורות שלכם בגוגל',
          'דוח חודשי קצר בוואטסאפ',
        ],
        fine: 'בלי התחייבות. מבטלים מתי שרוצים.',
      },
    },
    reviews: {
      label: 'מה הלקוחות אומרים',
      h2: 'ביקורות אמיתיות מעסקים אמיתיים.',
      googleCta: 'לכל הביקורות בגוגל ←',
    },
    howItWorks: {
      label: 'איך זה עובד',
      h2: 'מהודעה אחת ללקוחות שמוצאים אתכם.',
      steps: [
        {
          num: '01',
          title: 'ספרו לנו על העסק שלכם',
          desc: 'מה אתם עושים, מי הלקוחות שלכם ומה מייחד אתכם. שיחה קצרה מספיקה.',
        },
        {
          num: '02',
          title: 'אנחנו בונים הכל',
          desc: 'אנחנו כותבים ומעצבים את האתר ומקימים את הפרופיל העסקי שלכם בגוגל. אתם לא צריכים להכין כלום.',
        },
        {
          num: '03',
          title: 'אתם נותנים פידבק',
          desc: 'אתם רואים הכל לפני שזה עולה לאוויר ואומרים לנו מה לשנות, עד שאתם אוהבים את זה.',
        },
        {
          num: '04',
          title: 'עולים לאוויר',
          desc: 'האתר שלכם עולה לאוויר, העסק שלכם מופיע בגוגל ואנשים מתחילים לפנות אליכם. אנחנו כאן אם תצטרכו משהו בהמשך.',
        },
      ],
    },
    work: {
      label: 'העבודות שלנו',
      h2: 'אתרים שבנינו, באוויר ועובדים.',
      featured: {
        name: 'קבוצת איירקור',
        tagline: 'מיזוג אוויר ושיפוצים · בית שמש',
        points: [
          'אתר אחד, שני תחומים: הגולשים בוחרים מיזוג אוויר או שיפוצים ומגיעים לדף שבנוי בדיוק לשירות הזה.',
          'עברית ואנגלית, באותה רמה בשתי השפות.',
          'בנוי כדי שיתקשרו: כפתורי חיוג ווואטסאפ בכל מקום, וטופס הצעת מחיר ששואל את השאלות הנכונות.',
          'כל דף מותאם לחיפוש המקומי שלו בגוגל, כמו "מיזוג אוויר בבית שמש".',
        ],
        liveCta: 'לאתר החי ←',
        liveUrl: 'https://aircor.co.il',
        pagesLabel: 'או ישר לדף:',
        pages: [
          { label: 'מיזוג אוויר', url: 'https://aircor.co.il/ac' },
          { label: 'שיפוצים', url: 'https://aircor.co.il/renovations' },
        ],
        videoLabel: 'הקלטת מסך של דף הבית של איירקור, בחירה בין מיזוג אוויר לשיפוצים',
        acAlt: 'דף מיזוג האוויר של איירקור בטלפון',
        renovationsAlt: 'דף השיפוצים של איירקור בטלפון',
      },
      more: {
        h3: 'צריכים יותר מדף?',
        desc: 'אנחנו בונים גם מערכות מלאות, כמו מערכת ההזמנות וניהול המשלוחים של פרי הדר.',
        liveCta: 'לאתר ←',
        liveUrl: 'https://prihadar.co.il',
        shotAlt: 'דשבורד הניהול של פרי הדר',
      },
    },
    about: {
      label: 'הצוות שלנו',
      intro: 'ב‑EnBee אתם עובדים ישירות מול מי שבונה את האתר שלכם: בלי מתווכים ובלי לעבור מנציג לנציג.',
      members: [
        {
          name: 'נועם',
          role: 'עיצוב ובנייה',
          bio: 'מפתח תוכנה עם ניסיון בבניית מוצרים בסטארטאפים. אני מעצב ובונה את האתר שלכם מאפס, מהסקיצה הראשונה ועד העלייה לאוויר.',
          photo: '/noam-v3.jpg',
        },
        {
          name: 'אפרת',
          role: 'ליווי לקוחות ושיווק',
          bio: 'אני מלווה אתכם מהשיחה הראשונה ועד שהאתר באוויר, ודואגת שהנוכחות שלכם ברשת תשקף בדיוק את מי שאתם באמת.',
          photo: '/efrat.jpg',
        },
      ],
    },
    faq: {
      label: 'שאלות נפוצות',
      h2: 'שאלות? יש לנו תשובות.',
      items: [
        {
          q: "כמה זה עולה?",
          a: "הכל עולה 3,000₪ כולל מע״מ, ובמבצע ההשקה 2,500₪ (עד 31.12.2026): האתר, הפרופיל העסקי בגוגל, הקידום הבסיסי, ודומיין ואחסון לשנה הראשונה. זה מחיר סגור שמסכמים לפני שמתחילים, בלי הפתעות.",
        },
        {
          q: "כמה זמן זה לוקח?",
          a: "בדרך כלל שבוע עד שבועיים, מהשיחה הראשונה ועד שהאתר שלכם באוויר. לפעמים גוגל לוקח עוד כמה ימים לאמת פרופיל עסקי חדש.",
        },
        {
          q: "מה אני צריך להכין?",
          a: "כלום. אנחנו כותבים את הטקסטים ודואגים להכל. אם יש לכם לוגו או תמונות מהעבודה שלכם, מצוין. אם לא, גם זה בסדר.",
        },
        {
          q: "מה אם אני רוצה שינויים?",
          a: "אתם רואים הכל לפני שזה עולה לאוויר ואומרים לנו מה לשנות, עד שאתם מרוצים. אחרי ההשקה, שינויים קטנים כלולים ב‑EnBee Pro, או במרחק הודעה.",
        },
        {
          q: "יש עלויות חודשיות?",
          a: "אין שום תשלום חודשי חובה. דומיין ואחסון כלולים בשנה הראשונה. אחרי זה אפשר לבחור ב‑EnBee Pro ב‑199₪ לחודש, או להשאיר רק דומיין ואחסון ב‑350₪ לשנה.",
        },
        {
          q: "מה זה EnBee Pro?",
          a: "מסלול חודשי אופציונלי ב‑199₪ (או 1,990₪ לשנה) שדואג שהאתר והפרופיל בגוגל ימשיכו לעבוד בשבילכם: דומיין ואחסון, עד 3 שינויים קטנים בחודש, פוסט בגוגל כל חודש, מענה לביקורות ודוח חודשי קצר בוואטסאפ. החודש הראשון עלינו, ומבטלים מתי שרוצים.",
        },
        {
          q: "אנשים ימצאו אותי בגוגל?",
          a: "זו בדיוק המטרה. אנחנו מקימים לכם פרופיל עסקי בגוגל, שזה מה שמופיע בגוגל מפות ובחיפושים כמו \"חשמלאי באזור שלי\", ובונים את האתר כך שגוגל יוכל לקרוא ולהבין אותו. להגיע לראש התוצאות לוקח זמן, וביקורות מלקוחות מרוצים עוזרות מאוד, ולכן הרבה עסקים מריצים גם פרסום כדי להתחיל לקבל לקוחות מיד.",
        },
        {
          q: "כבר יש לי פרופיל בגוגל. זו בעיה?",
          a: "בכלל לא. אנחנו נשפר את הקיים: נעדכן את הפרטים, נוסיף תמונות ושירותים ונחבר אותו לאתר החדש.",
        },
        {
          q: "האתר בבעלותי?",
          a: "כן. האתר, הדומיין והפרופיל העסקי בגוגל שלכם. אנחנו מארחים את האתר בשבילכם, ואם תרצו להעביר אותו למקום אחר, נעביר לכם הכל.",
        },
        {
          q: "אני לא יכול פשוט לבנות את זה לבד עם AI או Wix?",
          a: "אפשר. אבל עדיין תצטרכו לכתוב את הטקסטים, לעצב, לקנות ולחבר דומיין, לדאוג לאחסון, להקים פרופיל עסקי בגוגל ולוודא שגוגל מוצא אתכם. איתנו זו שיחה קצרה אחת ואנחנו דואגים להכל. ויש לכם גם בן אדם אמיתי להתקשר אליו כשתרצו שינוי.",
        },
      ],
    },
    contact: {
      label: 'צרו קשר',
      h2: 'בואו נדאג שימצאו אתכם.',
      sub: 'השאירו פרטים ונחזור אליכם כדי לשמוע על העסק שלכם.',
      nameLabel: 'שם',
      namePlaceholder: '',
      phoneLabel: 'מספר טלפון',
      phonePlaceholder: '',
      msgLabel: 'רוצים להוסיף או לשאול משהו? (אופציונלי)',
      msgPlaceholder: 'שאלה, פרט קטן, או כל מה שעולה לכם בראש...',
      submitBtn: 'שליחה',
      orWhatsapp: 'שלחו לנו הודעה בוואטסאפ',
      orCall: 'התקשרו אלינו',
      emailPrefix: 'מעדיפים מייל?',
      whatsappMessage: 'היי, הגעתי מהאתר של EnBee ואשמח לשמוע עוד.',
      noCommit: 'ללא התחייבות. רק שיחה.',
      successTitle: 'ההודעה נשלחה!',
      successMsg: 'תודה על הפנייה. נחזור אליכם בהקדם.',
      errorMsg: 'משהו השתבש. נסו שוב או שלחו לנו הודעה בוואטסאפ.',
    },
    footer: {
      copyright: '© 2026 EnBee',
      location: 'כל הארץ',
      tagline: 'אתרים ופרופיל עסקי בגוגל לעסקים בישראל.',
      contactHeading: 'יצירת קשר',
      callAria: 'התקשרו אלינו',
    },
  },
} as const;

export type Translations = (typeof t)[Lang];
