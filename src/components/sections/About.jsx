import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Check, Clapperboard, Megaphone, Scissors, Users } from 'lucide-react';
import { useSite } from '@/lib/site-state';
import { BrandName } from '../brand';

/* Language switching: after the first switch, every illustration rises in again with a blur.
   (The cards remount when the language changes, so this is tracked outside them.) */
let firstLang = null;
let switchedOnce = false;

/* The client's own illustrations (saved as WebP) */
function Illustration({ name, width, height, alt }) {
  const { lang, motionAllowed } = useSite();
  if (firstLang === null) firstLang = lang;
  if (lang !== firstLang) switchedOnce = true;
  const animate = motionAllowed && switchedOnce;
  return (
    <motion.div
      initial={animate ? { opacity: 0, y: 28, filter: 'blur(10px)' } : false}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.75, delay: 0.12, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <img
        src={`/brand/ill-${name}-900.webp`}
        srcSet={`/brand/ill-${name}-480.webp 480w, /brand/ill-${name}-900.webp 900w`}
        sizes="(min-width: 768px) 440px, 92vw"
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="mx-auto w-[min(440px,100%)] transition-transform duration-500 ease-out hover:-translate-y-1"
      />
    </motion.div>
  );
}
function ProfileIllustration() {
  const { lang, t } = useSite();
  const en = lang === 'en';
  return (
    <Illustration
      name={en ? 'profile-en' : 'profile'}
      width="900"
      height="1080"
      alt={t(
        'צילום מסך של עמוד אינסטגרם עסקי: תמונת פרופיל, היילייטס של תוצאות, ביקורות, טיפים ושאלות נפוצות, ופיד של סרטונים עם אלפי צפיות',
        'Screenshot of a business Instagram profile: profile picture, highlights for results, reviews, tips and FAQ, and a feed of videos with thousands of views'
      )}
    />
  );
}
function AdIllustration() {
  const { lang, t } = useSite();
  const en = lang === 'en';
  return (
    <Illustration
      name={en ? 'ad-en' : 'ad'}
      width="900"
      height="1080"
      alt={t(
        'צילום מסך של תיבת הודעות עסקית: חמש הודעות חדשות מלקוחות שראו את הפרסומת, ששואלים על מחיר וזמינות',
        'Screenshot of a business inbox: five new messages from customers who saw the ad, asking about price and availability'
      )}
    />
  );
}
function ScriptIllustration() {
  const { t } = useSite();
  return (
    <Illustration
      name="script"
      width="900"
      height="968"
      alt={t(
        'איור: טלפון מצלם בעל עסק, לצד תסריט עם הוק, ערך וקריאה לפעולה, סטוריבורד, לוח תוכן, טבעת תאורה ומיקרופון',
        'Illustration: a phone filming a business owner, next to a script with a hook, value and call to action, a storyboard, a content calendar, a ring light and a microphone'
      )}
    />
  );
}
function EditorIllustration() {
  const { t } = useSite();
  return (
    <Illustration
      name="editor"
      width="900"
      height="1045"
      alt={t(
        'איור: טלפון עם עורך וידאו, פיד של סרטונים ופס צילום שמקיף אותו',
        'Illustration: a phone with a video editor, a feed of videos and a film strip around it'
      )}
    />
  );
}

const STATEMENT = {
  he: 'כל סרטון נבנה כדי להביא לכם לקוחות, לא רק צפיות.',
  en: 'Every video is built to bring you customers, not just views.',
};

// Each card: the client's problem in their own words, then how we solve it.
const CARDS_HE = [
  {
    icon: Users,
    eyebrow: 'תוכן אורגני ועמוד אינסטגרם',
    problem: 'נכנסים לאינסטגרם שלי ויוצאים אחרי שתי שניות.',
    title: 'עמוד שגורם להם להישאר, לעקוב ולחזור.',
    points: [
      'ביו והיילייטס שמסבירים מה אתם תוך שנייה',
      'סדרות תוכן קבועות שבונות קהל שהופך ללקוחות',
      'רילס, טיקטוק ושורטס שמראים את העסק כמו שהוא באמת',
    ],
    Mock: ProfileIllustration,
  },
  {
    icon: Megaphone,
    eyebrow: 'מודעות ממומנות',
    problem: 'אני משלם על מודעות ומקבל לייקים, לא לקוחות.',
    title: 'מודעה שעוצרת גלילה ומביאה הודעות.',
    points: [
      'הוק שתופס בשנייה הראשונה, לפני שממשיכים לגלול',
      'מסר אחד ברור בכל מודעה, בלי לבלבל את הצופה',
      'קריאה לפעולה שהופכת צפייה לפנייה',
    ],
    Mock: AdIllustration,
  },
  {
    icon: Scissors,
    eyebrow: 'עריכת פרימיום',
    problem: 'אני מוכר שירות ברמה גבוהה, אבל הסרטונים שלי נראים זולים.',
    title: 'סרטון שנראה יקר, כדי שגם המחיר שלכם ייראה מוצדק.',
    points: [
      'בולטים בפיד, גם כשכולם מסביב נראים אותו דבר',
      'מזהים אתכם מהשנייה הראשונה, עוד לפני שרואים את השם',
      'לקוחות שסומכים עליכם עוד לפני השיחה הראשונה',
    ],
    Mock: EditorIllustration,
  },
  {
    icon: Clapperboard,
    eyebrow: 'רעיונות, תסריט וצילום',
    problem: 'יש לי מצלמה בטלפון, אבל אין לי מושג מה לצלם.',
    title: 'תוכן שמתוכנן להביא לקוחות, לא רק למלא את הפיד.',
    points: [
      'רעיונות ותסריטים שנבנים סביב מה שהלקוחות שלכם מחפשים',
      'כל צילום מראה למה כדאי לבחור דווקא בכם',
      'עזרה בצילום, או עבודה עם מה שכבר צילמתם',
    ],
    Mock: ScriptIllustration,
  },
];

const CARDS_EN = [
  {
    icon: Users,
    eyebrow: 'Organic content & Instagram profile',
    problem: 'People land on my Instagram and leave after two seconds.',
    title: 'A profile that makes them stay, follow and come back.',
    points: [
      'A bio and highlights that explain what you do in a second',
      'Ongoing content series that build an audience that turns into customers',
      'Reels, TikToks and Shorts that show your business as it really is',
    ],
    Mock: ProfileIllustration,
  },
  {
    icon: Megaphone,
    eyebrow: 'Paid ads',
    problem: 'I pay for ads and get likes, not customers.',
    title: 'Ads that stop the scroll and bring in messages.',
    points: [
      'A hook that grabs them in the first second, before they scroll on',
      'One clear message per ad, nothing to confuse the viewer',
      'A call to action that turns views into leads',
    ],
    Mock: AdIllustration,
  },
  {
    icon: Scissors,
    eyebrow: 'Premium editing',
    problem: 'My service is high-end, but my videos look cheap.',
    title: 'Videos that look expensive, so your prices feel justified.',
    points: [
      'Stand out in the feed, even when everyone else looks the same',
      'People recognise you in the first second, before they see your name',
      'Clients who trust you before the first call',
    ],
    Mock: EditorIllustration,
  },
  {
    icon: Clapperboard,
    eyebrow: 'Ideas, scripts & filming',
    problem: 'I have a camera on my phone, but no idea what to film.',
    title: 'Content planned to win customers, not just fill your feed.',
    points: [
      'Ideas and scripts built around what your customers are looking for',
      'Every shot shows why they should choose you',
      "Help on set, or we work with what you've already filmed",
    ],
    Mock: ScriptIllustration,
  },
];

export default function About() {
  const { lang, t } = useSite();
  const CARDS = lang === 'en' ? CARDS_EN : CARDS_HE;
  return (
    <section id="about" aria-labelledby="about-title" className="py-24 md:py-32">
      <div className="wrap">
        <div className="mx-auto max-w-[860px] text-center">
          <h2 id="about-title" className="section-title">
            {t('העסק שלך', 'Your business')} <span className="mark">{t('ראוי ליותר', 'deserves more')}</span>
          </h2>
          <p className="lead mx-auto mt-6 max-w-[36em]">
            <BrandName />{' '}
            {t(
              'עוזרים לבעלי עסקים לצמוח ברשתות: יותר אנשים שמכירים אתכם, יותר פניות ויותר לקוחות. מעסק שרק נפתח ועד מותג שמוכן לגדול.',
              'helps business owners grow on social media: more people who know you, more enquiries and more customers. From a business that just opened to a brand ready to scale.'
            )}
          </p>
          <ScrollStatement key={lang} text={STATEMENT[lang]} />
        </div>

        {/* The grid keeps the Hebrew order in both languages, so each card (and its illustration)
            stays in the same place when the language changes; the text inside follows the language */}
        <ul dir="rtl" className="mt-16 grid gap-4 md:grid-cols-2 md:gap-5">
          {CARDS.map(({ icon: Icon, eyebrow, problem, title, points, Mock }) => (
            <li key={eyebrow} dir={lang === 'he' ? 'rtl' : 'ltr'} className="card flex flex-col overflow-hidden p-7 md:p-9">
              <span className="icon-chip">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-5 text-[1.05rem] font-bold text-[#007a8f]">{eyebrow}</p>
              {/* the client's problem, as a message they might send us */}
              <p className="mt-4 self-start rounded-[18px] rounded-ss-[6px] bg-paper px-4 py-2.5 text-[1rem] leading-snug text-[#474747]">
                <span className="sr-only">{t('הבעיה: ', 'The problem: ')}</span>
                {t(`״${problem}״`, `“${problem}”`)}
              </p>
              <h3 className="mt-4 text-[1.7rem] font-extrabold leading-tight tracking-[-0.03em]">{title}</h3>
              <ul className="mt-5 space-y-2.5">
                {points.map((p) => (
                  <li key={p} className="flex gap-3 text-[1.02rem] text-[#2b2b2b]">
                    <span className="check"><Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" /></span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-10">
                <Mock />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Words go from grey to black as the paragraph scrolls through the screen */
function ScrollStatement({ text }) {
  const { motionAllowed, lang } = useSite();
  // one line from tablet width up: the font shrinks with the screen (the English line is longer)
  const cls = `mx-auto mt-12 max-w-[30em] text-[clamp(1.4rem,2.6vw,2rem)] font-bold leading-snug tracking-[-0.02em] md:max-w-none md:whitespace-nowrap ${
    lang === 'en' ? 'md:text-[min(2rem,calc((100vw_-_64px)/27))]' : 'md:text-[min(2.1rem,calc((100vw_-_64px)/23))]'
  }`;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.5'] });
  const words = text.split(' ');

  if (!motionAllowed) {
    return <p ref={ref} className={cls}>{text}</p>;
  }
  return (
    <p ref={ref} className={cls}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, n) => (
          <Word key={n} progress={scrollYProgress} range={[n / words.length, (n + 1) / words.length]}>
            {w}
          </Word>
        ))}
      </span>
    </p>
  );
}

function Word({ children, progress, range }) {
  const color = useTransform(progress, range, ['#7f7f7a', '#0a0a0a']);
  return (
    <>
      <motion.span style={{ color }}>{children}</motion.span>{' '}
    </>
  );
}
