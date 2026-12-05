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
const AdPhone = () => <PhoneShot name="ad" alt="דוגמה למודעה ממומנת בפורמט רילס, עם הוק בראש הסרטון וכפתור שליחת הודעה" />;

const STATEMENT =
  'אתם ממשיכים לנהל את העסק. אנחנו דואגים לרעיון, לתסריט, לצילום, לעריכה, לטקסט על המסך ולעמוד שבו הכל נראה. מעסק שנפתח החודש ועד מותג עם מחלקת שיווק.';

const CARDS = [
  {
    icon: Users,
    eyebrow: 'תוכן אורגני',
    title: 'קהל שמכיר אתכם וחוזר.',
    points: ['רילס, טיקטוק ושורטס בפורמט אנכי', 'סדרות תוכן קבועות, לא סרטון חד-פעמי', 'שדרוג עמוד האינסטגרם: ביו, היילייטס וסדר בפיד'],
    Mock: ProfilePhone,
  },
  {
    icon: Megaphone,
    eyebrow: 'מודעות ממומנות',
    title: 'סרטון שעוצר גלילה ומביא פניות.',
    points: ['הוק שתופס מהשנייה הראשונה', 'מסר אחד ברור בכל מודעה', 'קריאה לפעולה שמובילה לפנייה'],
    Mock: AdPhone,
  },
  {
    icon: Clapperboard,
    eyebrow: 'תסריט וצילום',
    title: 'יודעים מה מצלמים לפני שמדליקים מצלמה.',
    points: ['רעיונות ותסריטים שנכתבים בשבילכם', 'יום צילום עם רשימת שוטים מוכנה מראש', 'עזרה בצילום, וגם עבודה עם חומרים שכבר יש לכם'],
    Mock: ScriptMock,
  },
  {
    icon: Scissors,
    eyebrow: 'עריכה וכל הפרטים הקטנים',
    title: 'מה שאף אחד לא רואה, עד שהוא חסר.',
    points: ['עריכה בקצב של הרשתות', 'כתוביות, מוזיקה וצבע', 'קופי לכיתוב ולטקסט על המסך'],
    Mock: TimelineMock,
  },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-24 md:py-32">
      <div className="wrap">
        <div className="mx-auto max-w-[860px] text-center">
          <h2 id="about-title" className="section-title">
            סרטון קצר. <span className="mark">כל מה שמסביב,</span> עלינו.
          </h2>
          <p className="lead mx-auto mt-6 max-w-[36em]">
            <BrandName /> יוצרים סרטונים קצרים לבעלי עסקים בכל רמה ולכל צורך, מתוכן אורגני ועד מודעות ממומנות.
          </p>
          <ScrollStatement text={STATEMENT} />
        </div>

        <ul className="mt-16 grid gap-4 md:grid-cols-2 md:gap-5">
          {CARDS.map(({ icon: Icon, eyebrow, title, points, Mock }) => (
            <li key={eyebrow} className="card flex flex-col overflow-hidden p-7 md:p-9">
              <span className="icon-chip">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-5 text-[1.05rem] font-bold text-[#007a8f]">{eyebrow}</p>
              <h3 className="mt-1 text-[1.7rem] font-extrabold leading-tight tracking-[-0.03em]">{title}</h3>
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
    return <p ref={ref} className="mx-auto mt-12 max-w-[30em] text-[clamp(1.4rem,2.6vw,2rem)] font-bold leading-snug tracking-[-0.02em]">{text}</p>;
  }
  return (
    <p ref={ref} className="mx-auto mt-12 max-w-[30em] text-[clamp(1.4rem,2.6vw,2rem)] font-bold leading-snug tracking-[-0.02em]">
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
