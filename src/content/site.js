// ─────────────────────────────────────────────────────────────
//  כל פרטי העסק במקום אחד. שינוי כאן מתעדכן בכל האתר.
//  Everything about the business lives here.
// ─────────────────────────────────────────────────────────────

export const BRAND = 'deymzzz prod.';
// The name as written inside Hebrew text
export const BRAND_HE = 'דאיימז פרודקשן';

// WhatsApp number in international format, digits only (972 + number without the leading 0)
export const WHATSAPP_NUMBER = '972559253821';
export const WHATSAPP_MESSAGE = {
  he: 'היי, הגעתי מהאתר של דאיימז פרודקשן ואשמח לשמוע פרטים',
  en: "Hi, I found deymzzz prod. through your website and I'd like to hear more",
};

export const CONTACT_EMAIL = 'contactspve@gmail.com';

// Leave '' to hide the link
export const INSTAGRAM_URL = '';
export const TIKTOK_URL = '';

// Google Apps Script web-app URL that emails form submissions (see ContactFormScript.gs)
export const FORM_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbxx2_svpDVhENyJGh-AvgqV093Jjt0Gw_IY-H1dsSkd1Q069zUSoEPBIg2YyEFx2UQPdg/exec';

// ── Legal details (required by Israeli law; fill in before launch) ──
// Shown in the privacy policy, terms and accessibility statement.
export const LEGAL = {
  ownerName: 'דמיטרי סמירנוב',   // the name the business is registered under
  ownerNameEn: 'Dmitry Smirnov',
  businessId: '',                // optional: מספר עוסק. Shown in the legal pages only when filled in
  // No phone number or postal address is shown anywhere on the site, by the owner's choice.
  // Contact is by email and WhatsApp messages.
  lastUpdated: '27.12.2026',
};

/** WhatsApp link with the opening message in the visitor's language ('he' | 'en'). */
export function whatsappHref(lang = 'he') {
  const message = WHATSAPP_MESSAGE[lang] || WHATSAPP_MESSAGE.he;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// ── Hero: the rotating question (changes every 4.5 seconds) ──
export const HERO_QUESTIONS = {
  he: [
  'העסק שלכם טוב יותר ממה שרואים באינסטגרם?',
  'מעלים סרטונים, ואף אחד לא עוצר לצפות?',
  'משלמים על מודעות שלא מביאות פניות?',
  'אין לכם זמן לחשוב מה לצלם השבוע?',
  'המתחרים כבר ברילס, ואתם עדיין מתלבטים?',
  'יש לכם רעיון לסרטון, ואין מי שיביא אותו לחיים?',
  ],
  en: [
    'Is your business better than your Instagram shows?',
    'Posting videos, but no one stops to watch?',
    "Paying for ads that don't bring in leads?",
    'No time to figure out what to film this week?',
    'Your competitors are on Reels. Still on the fence?',
    'Got a video idea, but no one to bring it to life?',
  ],
};

export const FAQ = {
  he: [
  {
    q: 'זה מתאים גם לעסק קטן?',
    a: 'כן. אנחנו עובדים עם עסקים בכל שלב, מעסק שנפתח החודש ועד מותג עם תקציב פרסום. ההיקף נבנה לפי מה שהעסק צריך עכשיו.',
  },
  {
    q: 'כמה זה עולה?',
    a: 'תלוי במה שצריך: סרטון בודד, סדרה חודשית, יום צילום או קמפיין ממומן. אחרי שיחה קצרה תקבלו הצעת מחיר מסודרת וברורה.',
  },
  {
    q: 'אין לי רעיונות לתוכן. זו בעיה?',
    a: 'ממש לא. הרעיונות והתסריטים הם חלק מהעבודה. אתם מספרים על העסק, ואנחנו מביאים את הרעיונות.',
  },
  {
    q: 'אתם גם מצלמים, או רק עורכים?',
    a: 'גם וגם. אנחנו עוזרים בצילום, ואם כבר יש לכם חומרים מצולמים, אפשר לעבוד גם איתם.',
  },
  {
    q: 'תוכן אורגני או מודעות ממומנות?',
    a: 'תלוי במטרה. תוכן אורגני בונה אמון וקהל לאורך זמן, ומודעה ממומנת מביאה פניות מהר יותר. לרוב השילוב עובד הכי טוב, ונעזור לכם לבחור.',
  },
  {
    q: 'איך מתחילים?',
    a: 'שולחים הודעה בוואטסאפ או ממלאים את הטופס. נקבע שיחה קצרה, נבין מה העסק צריך ונציע תוכנית עבודה.',
  },
],
  en: [
    {
      q: 'Is this right for a small business?',
      a: 'Yes. We work with businesses at every stage, from one that opened this month to a brand with an ad budget. The scope is built around what your business needs right now.',
    },
    {
      q: 'How much does it cost?',
      a: "It depends on what you need: a single video, a monthly series, a shoot day or a paid campaign. After a short call you'll get a clear, detailed quote.",
    },
    {
      q: "I don't have content ideas. Is that a problem?",
      a: 'Not at all. Ideas and scripts are part of the job. You tell us about your business, and we bring the ideas.',
    },
    {
      q: 'Do you film too, or only edit?',
      a: 'Both. We help with filming, and if you already have footage, we can work with that too.',
    },
    {
      q: 'Organic content or paid ads?',
      a: "It depends on your goal. Organic content builds trust and an audience over time, while paid ads bring in leads faster. A mix usually works best, and we'll help you choose.",
    },
    {
      q: 'How do we get started?',
      a: "Send us a WhatsApp message or fill in the form. We'll book a short call, understand what your business needs and propose a plan.",
    },
  ],
};
