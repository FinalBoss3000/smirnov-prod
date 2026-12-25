// ─────────────────────────────────────────────────────────────
//  כל פרטי העסק במקום אחד. שינוי כאן מתעדכן בכל האתר.
//  Everything about the business lives here.
// ─────────────────────────────────────────────────────────────

export const BRAND = 'deymzzz prod.';
// The name as written inside Hebrew text
export const BRAND_HE = 'דאיימז פרודקשן';

// WhatsApp number in international format, digits only (972 + number without the leading 0)
export const WHATSAPP_NUMBER = '972559253821';
export const WHATSAPP_MESSAGE = 'היי, הגעתי מהאתר של דאיימז פרודקשן ואשמח לשמוע פרטים';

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
  ownerName: '',            // שם בעל/ת העסק או שם החברה
  businessId: '',           // מספר עוסק / ח.פ.
  mailingAddress: '',       // כתובת למשלוח דואר (רחוב ועיר)
  accessibilityCoordinator: '', // שם רכז/ת הנגישות
  accessibilityPhone: '055-925-3821',
  lastUpdated: '05.12.2026',
};

export function whatsappHref(message = WHATSAPP_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// ── Hero: the rotating question (changes every 4 seconds) ──
export const HERO_QUESTIONS = [
  'העסק שלכם טוב יותר ממה שרואים באינסטגרם?',
  'מעלים סרטונים, ואף אחד לא עוצר לצפות?',
  'משלמים על מודעות שלא מביאות פניות?',
  'אין לכם זמן לחשוב מה לצלם השבוע?',
  'המתחרים כבר ברילס, ואתם עדיין מתלבטים?',
  'יש לכם רעיון לסרטון, ואין מי שיביא אותו לחיים?',
];

export const SERVICES = [
  { title: 'סרטונים קצרים', text: 'רילס, טיקטוק ושורטס. אנכי, מהיר, ונבנה כדי שיצפו בו עד הסוף.' },
  { title: 'תוכן אורגני', text: 'סדרות תוכן קבועות שבונות קהל שמכיר אתכם וחוזר אליכם.' },
  { title: 'מודעות ממומנות', text: 'סרטון שעוצר גלילה בשנייה הראשונה ומוביל לפנייה.' },
  { title: 'צילום', text: 'יום צילום מתוכנן, עם רשימת שוטים מוכנה מראש. בלי לאלתר בשטח.' },
  { title: 'כתיבת תסריטים', text: 'הוק שתופס, מבנה שמחזיק, וסוף שאומר לצופה מה לעשות.' },
  { title: 'קופירייטינג', text: 'כיתובים, טקסט על המסך וקריאה לפעולה, בשפה של הלקוחות שלכם.' },
  { title: 'שדרוג עמוד האינסטגרם', text: 'ביו, היילייטס, קאברים וסדר בפיד, כדי שמי שנכנס יבין מיד מה אתם.' },
  { title: 'כל הפרטים הקטנים', text: 'כתוביות, מוזיקה, קצב וצבע. מה שאף אחד לא רואה, עד שהוא חסר.' },
];

export const FAQ = [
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
];
