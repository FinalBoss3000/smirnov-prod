// ─────────────────────────────────────────────────────────────
//  "About me" section (the founder). Everything shown there is in this file.
//
//  TODO (founder): add your photo.
//    1. Save a portrait photo (4:5, at least 800×1000) as public/brand/founder.webp
//    2. Set  photo: '/brand/founder.webp'
//    While photo is empty, a dark placeholder with the brand star is shown.
//
//  Intro video (optional, vertical 9:16):
//    Put the file at public/videos/founder-intro.mp4 and a cover image at
//    public/videos/founder-intro.jpg. The video card appears by itself once the
//    file is live (the site checks for it only when the section scrolls near).
//    Until then nothing about the video is shown.
// ─────────────────────────────────────────────────────────────

export const FOUNDER = {
  photo: '', // TODO (founder): '/brand/founder.webp'
  photoAlt: { he: 'דמיטרי סמירנוב, מייסד דאיימז פרודקשן', en: 'Dmitry Smirnov, founder of deymzzz prod.' },

  name: { he: 'דמיטרי סמירנוב', en: 'Dmitry Smirnov' },
  role: { he: 'מייסד דאיימז פרודקשן', en: 'Founder, deymzzz prod.' },

  // Section heading. The part in `mark` gets the cyan highlight.
  heading: {
    he: { before: 'נעים להכיר,', mark: 'אני דמיטרי' },
    en: { before: 'Nice to meet you,', mark: "I'm Dmitry" },
  },

  // Speaks to the client: their problem, what I bring, why they can trust me.
  bio: {
    he: [
      'אחרי שנים של יצירת ועריכת תוכן הבנתי מה עוצר את רוב העסקים מלצמוח: הם מצוינים במה שהם עושים, אבל הסרטונים שלהם לא מראים את זה.',
      'הלקוחות שלכם מחליטים תוך שניות אם לעצור, לסמוך ולפנות. אני בונה את הסרטונים ואת עמוד האינסטגרם שלכם כך שההחלטה הזאת תהיה לטובתכם.',
      'עבדתי עם מאמני כושר, יוצרי קורסים ועסקי שירות, ואני יודע מה הופך צופה ללקוח.',
    ],
    en: [
      "After years of creating and editing content, I realised what stops most businesses from growing: they're great at what they do, but their videos don't show it.",
      'Your customers decide in seconds whether to stop, trust you and get in touch. I build your videos and your Instagram page so that decision goes your way.',
      "I've worked with fitness coaches, course creators and service businesses, and I know what turns a viewer into a customer.",
    ],
  },

  howIWork: {
    he: 'איך אני עובד: קודם כול לומד את העסק שלכם: איך אתם עובדים, מי הלקוחות שלכם ולמה בוחרים דווקא בכם. רק אז מתחילים לכתוב ולצלם. אני מלווה כל פרויקט אישית, מההתחלה ועד הסוף.',
    en: 'How I work: first I get to know your business: how you work, who your customers are and why they choose you. Only then do we start writing and filming. I guide every project personally, from start to finish.',
  },

  video: {
    src: '/videos/founder-intro.mp4',
    poster: '/videos/founder-intro.jpg',
    label: { he: 'הכירו אותי בסרטון קצר', en: 'Meet me in a short video' },
  },
};
