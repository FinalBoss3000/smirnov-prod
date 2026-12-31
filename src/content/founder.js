// ─────────────────────────────────────────────────────────────
//  "About me" section (the founder). Everything shown there is in this file.
//
//  TODO (founder): replace the placeholder texts below with your own words,
//  in Hebrew (he) and English (en). Keep the bio to 3–4 short lines.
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

  // TODO (founder): your own 3–4 lines.
  bio: {
    he: [
      'אני המייסד של דאיימז פרודקשן.',
      'אני עובד עם בעלי עסקים שרוצים שהתוכן שלהם יעבוד בשבילם: יביא פניות, לא רק צפיות.',
      'כל פרויקט מתחיל בשיחה על העסק, על הלקוחות שלכם ועל מה שהם מחפשים.',
    ],
    en: [
      "I'm the founder of deymzzz prod.",
      'I work with business owners who want their content to work for them: to bring enquiries, not just views.',
      'Every project starts with a conversation about your business, your customers and what they are looking for.',
    ],
  },

  // TODO (founder): one line about how you work.
  howIWork: {
    he: 'איך אני עובד: שיחה אחת, תוכנית תוכן ברורה, וליווי מהרעיון ועד הסרטון שעולה לאוויר.',
    en: 'How I work: one conversation, a clear content plan, and support from the idea to the video going live.',
  },

  video: {
    src: '/videos/founder-intro.mp4',
    poster: '/videos/founder-intro.jpg',
    label: { he: 'הכירו אותי בסרטון קצר', en: 'Meet me in a short video' },
  },
};
