import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Check, Clapperboard, Megaphone, Scissors, Users } from 'lucide-react';
import { useSite } from '@/lib/site-state';
import { BrandName } from '../brand';
import { ScriptMock, TimelineMock } from '../mocks';

/* A finished phone picture (mockups-design.com iPhone 16 mockup, flattened with our screen) */
function PhoneShot({ name, alt }) {
  return (
    <img
      src={`/brand/phone-${name}-720.webp`}
      srcSet={`/brand/phone-${name}-440.webp 440w, /brand/phone-${name}-720.webp 720w`}
      sizes="(min-width: 768px) 260px, 60vw"
      alt={alt}
      width="720"
      height="1472"
      loading="lazy"
      decoding="async"
      className="mx-auto w-[min(260px,62%)] drop-shadow-[0_28px_40px_rgba(10,10,10,0.25)] transition-transform duration-500 ease-out hover:-translate-y-1"
    />
  );
}
const ProfilePhone = () => <PhoneShot name="profile" alt="דוגמה לעמוד אינסטגרם עסקי מעוצב, עם היילייטס וסרטונים בפיד" />;
const AdPhone = () => <PhoneShot name="ad" alt="דוגמה לשיחה: בעל עסק כותב שהוא משלם על מודעות ומקבל לייקים ולא לקוחות, ואנחנו עונים עם מודעה חדשה שעוצרת גלילה" />;

const STATEMENT =
  'רעיון, תסריט, צילום ועריכה: הכל עלינו. אתם רק ממשיכים לנהל את העסק.';

// Each card: the client's problem in their own words, then how we solve it.
const CARDS = [
  {
    icon: Users,
    eyebrow: 'תוכן אורגני ועמוד אינסטגרם',
    problem: 'נכנסים לאינסטגרם שלי ויוצאים אחרי שתי שניות.',
    title: 'עמוד שגורם להם להישאר, לעקוב ולחזור.',
    points: [
      'ביו והיילייטס שמסבירים מה אתם תוך שנייה',
      'סדרות תוכן קבועות שבונות קהל, לא סרטון חד-פעמי',
      'רילס, טיקטוק ושורטס שמראים את העסק כמו שהוא באמת',
    ],
    Mock: ProfilePhone,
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
    Mock: AdPhone,
  },
  {
    icon: Clapperboard,
    eyebrow: 'רעיונות, תסריט וצילום',
    problem: 'יש לי מצלמה בטלפון, אבל אין לי מושג מה לצלם.',
    title: 'מגיעים לצילום עם תוכנית, לא עם לחץ.',
    points: [
      'רעיונות ותסריטים שנכתבים בשבילכם',
      'רשימת שוטים מוכנה לפני יום הצילום',
      'עזרה בצילום, או עבודה עם מה שכבר צילמתם',
    ],
    Mock: ScriptMock,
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
    Mock: TimelineMock,
  },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-24 md:py-32">
      <div className="wrap">
        <div className="mx-auto max-w-[860px] text-center">
          <h2 id="about-title" className="section-title">
            העסק שלך <span className="mark">ראוי ליותר</span>
          </h2>
          <p className="lead mx-auto mt-6 max-w-[36em]">
            <BrandName /> יוצרים סרטונים קצרים לבעלי עסקים מכל תחום ובכל שלב: מתוכן אורגני שבונה קהל ועד מודעות ממומנות שמביאות לקוחות.
          </p>
          <ScrollStatement text={STATEMENT} />
        </div>

        <ul className="mt-16 grid gap-4 md:grid-cols-2 md:gap-5">
          {CARDS.map(({ icon: Icon, eyebrow, problem, title, points, Mock }) => (
            <li key={eyebrow} className="card flex flex-col overflow-hidden p-7 md:p-9">
              <span className="icon-chip">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-5 text-[1.05rem] font-bold text-[#007a8f]">{eyebrow}</p>
              {/* the client's problem, as a message they might send us */}
              <p className="mt-4 self-start rounded-[18px] rounded-ss-[6px] bg-paper px-4 py-2.5 text-[1rem] leading-snug text-[#474747]">
                <span className="sr-only">הבעיה: </span>״{problem}״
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
  const { motionAllowed } = useSite();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.5'] });
  const words = text.split(' ');

  if (!motionAllowed) {
    return <p ref={ref} className="mx-auto mt-12 max-w-[30em] text-[clamp(1.4rem,2.6vw,2rem)] font-bold md:max-w-none md:whitespace-nowrap md:text-[min(1.75rem,calc((100vw_-_64px)/31))] leading-snug tracking-[-0.02em]">{text}</p>;
  }
  return (
    <p ref={ref} className="mx-auto mt-12 max-w-[30em] text-[clamp(1.4rem,2.6vw,2rem)] font-bold md:max-w-none md:whitespace-nowrap md:text-[min(1.75rem,calc((100vw_-_64px)/31))] leading-snug tracking-[-0.02em]">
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
