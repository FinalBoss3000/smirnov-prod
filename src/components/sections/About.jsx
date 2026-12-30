import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { AudioLines, Check, ChevronsLeftRight, Clapperboard, Megaphone, Palette, Scissors, Sparkles, Users } from 'lucide-react';
import { useSite } from '@/lib/site-state';
import { BrandName } from '../brand';

/* Language switching: after the first switch, every illustration rises in again with a blur.
   (The cards remount when the language changes, so this is tracked outside them.) */
let firstLang = null;
let switchedOnce = false;

/* Rises in with a blur after a language switch (see firstLang above) */
function Rise({ children, className = '' }) {
  const { lang, motionAllowed } = useSite();
  if (firstLang === null) firstLang = lang;
  if (lang !== firstLang) switchedOnce = true;
  const animate = motionAllowed && switchedOnce;
  return (
    <motion.div
      className={className}
      initial={animate ? { opacity: 0, y: 28, filter: 'blur(10px)' } : false}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.75, delay: 0.12, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* The client's own illustrations (saved as WebP) */
function Illustration({ name, width, height, alt }) {
  return (
    <Rise>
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
    </Rise>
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
  const { lang, t } = useSite();
  const en = lang === 'en';
  return (
    <Illustration
      name={en ? 'script-en' : 'script'}
      width="900"
      height={en ? '992' : '952'}
      alt={t(
        'תוכנית תוכן חודשית: שבעה רעיונות לסרטונים, כל אחד עם הסטטוס שלו: מוכן, מצלמים כעת, תסריט או רעיון',
        "A monthly content plan: seven video ideas, each with its status: ready, filming, script or idea"
      )}
    />
  );
}
/* Premium editing: three real before/after frames from the client's own edits, the raw
   footage on the left half and the finished edit on the right, stacked like cards.
   Each card lifts on its own when the pointer is over it. */
const EDIT_CARDS = [
  { n: 2, pos: 'left-[1%] top-[15%] w-[39%] -rotate-[7deg] z-0' },
  { n: 3, pos: 'right-[0%] top-[8%] w-[40%] rotate-[5deg] z-0' },
  { n: 1, pos: 'left-1/2 top-0 w-[47%] -translate-x-1/2 z-10' },
];
function SplitCard({ n, pos }) {
  const { t } = useSite();
  const [split, setSplit] = useState(50); // % of the frame showing the raw footage
  const frame = useRef(null);
  const dragging = useRef(false);
  const moveTo = (clientX) => {
    const r = frame.current.getBoundingClientRect();
    setSplit(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };
  const onKey = (e) => {
    const step = e.shiftKey ? 10 : 4;
    const next = { ArrowLeft: split - step, ArrowRight: split + step, Home: 0, End: 100 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setSplit(Math.min(100, Math.max(0, next)));
  };
  return (
    <div className={`absolute ${pos}`}>
      <div className="rounded-[22px] border border-line bg-white p-[5%] shadow-[0_18px_40px_-20px_rgba(10,10,10,0.35)] transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_28px_50px_-20px_rgba(10,10,10,0.4)]">
        <div
          ref={frame}
          dir="ltr"
          className="relative aspect-[9/16] cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-[15px] bg-ink"
          onPointerDown={(e) => {
            dragging.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            moveTo(e.clientX);
          }}
          onPointerMove={(e) => dragging.current && moveTo(e.clientX)}
          onPointerUp={() => (dragging.current = false)}
          onPointerCancel={() => (dragging.current = false)}
        >
          <img src={`/brand/edit-${n}-after.webp`} alt="" width="540" height="960" loading="lazy" decoding="async" draggable={false} className="pointer-events-none absolute inset-0 h-full w-full object-cover" />
          <img
            src={`/brand/edit-${n}-before.webp`}
            alt=""
            width="540"
            height="960"
            loading="lazy"
            decoding="async"
            draggable={false}
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />
          <span aria-hidden="true" style={{ left: `${split}%` }} className="pointer-events-none absolute inset-y-0 w-[2px] -translate-x-1/2 bg-white/95" />
          <span
            role="slider"
            tabIndex={0}
            aria-label={t(`השוואה לפני ואחרי, דוגמה ${n}`, `Before and after comparison, example ${n}`)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(split)}
            aria-valuetext={t(`${Math.round(split)}% לפני העריכה`, `${Math.round(split)}% before editing`)}
            onKeyDown={onKey}
            style={{ left: `${split}%` }}
            className="absolute top-1/2 grid h-[15%] max-h-9 min-h-6 aspect-square -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink ring-2 ring-[#00D9FF] transition-transform duration-200 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <ChevronsLeftRight className="h-1/2 w-1/2" strokeWidth={2.4} aria-hidden="true" />
          </span>
          <span className="pointer-events-none absolute left-[6%] top-[4%] rounded-full bg-black/55 px-2 py-0.5 text-[clamp(0.55rem,1.6vw,0.72rem)] font-bold text-white backdrop-blur-sm">
            {t('לפני', 'Before')}
          </span>
          <span className="pointer-events-none absolute right-[6%] top-[4%] rounded-full bg-black px-2 py-0.5 text-[clamp(0.55rem,1.6vw,0.72rem)] font-bold text-white">
            {t('אחרי', 'After')}
          </span>
        </div>
      </div>
    </div>
  );
}
function EditingCards() {
  const { t } = useSite();
  const chips = [
    { Icon: Palette, label: t('תיקון צבעים', 'Colour grading') },
    { Icon: AudioLines, label: t('סאונד אפקטים', 'Sound design') },
    { Icon: Sparkles, label: t('גרפיקה', 'Motion graphics') },
  ];
  return (
    <Rise>
      <div
        role="group"
        aria-label={t(
          'שלוש דוגמאות מעבודות אמיתיות: בכל כרטיס, הפריים לפני העריכה ואחריה. גררו את הקו כדי להשוות',
          'Three examples from real projects: each card shows the frame before and after editing. Drag the line to compare'
        )}
        dir="ltr"
        className="relative mx-auto aspect-[440/400] w-[min(440px,100%)]"
      >
        {EDIT_CARDS.map((c) => (
          <SplitCard key={c.n} {...c} />
        ))}
      </div>
      <ul className="mt-5 flex flex-wrap justify-center gap-2">
        {chips.map(({ Icon, label }) => (
          <li key={label} className="flex items-center gap-2 rounded-full bg-paper px-3.5 py-2 text-[0.88rem] text-[#2b2b2b]">
            <Icon className="h-4 w-4" aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
    </Rise>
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
    Mock: EditingCards,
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
    Mock: EditingCards,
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
