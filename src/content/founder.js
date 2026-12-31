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

  // The founder's own words.
  bio: {
    he: [
      'זה התחיל ממצלמת GoPro שאמא קנתה לי ומסרטונים שערכתי לעצמי ליוטיוב. משם המשכתי לעריכה עבור צלמי כדורסל, ואחר כך לעבודה עם בעלי עסקים.',
      'ראיתי עסקים מצוינים שהסרטונים שלהם פשוט לא מראים כמה הם טובים. בשביל זה הקמתי את דאיימז פרודקשן.',
    ],
    en: [
      'It started with a GoPro my mom bought me and the videos I edited for my own YouTube channel. From there I went on to edit for basketball photographers, and then to work with business owners.',
      "I kept seeing great businesses whose videos simply didn't show how good they are. That's why I started deymzzz prod.",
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
