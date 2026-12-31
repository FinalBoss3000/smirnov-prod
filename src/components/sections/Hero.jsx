import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { HERO_QUESTIONS as QUESTIONS, whatsappHref } from '@/content/site';
import { useSite } from '@/lib/site-state';
import { BrandName, WhatsAppIcon, whatsappLinkProps } from '../brand';
import PhoneFan3D from '../PhoneFan3D';
import PixelField from '../ui/pixel-field';

const INTERVAL = 4500; // ms per question
const EASE = [0.16, 1, 0.3, 1];

export default function Hero() {
  const { motionAllowed, lang, t } = useSite();
  const HERO_QUESTIONS = QUESTIONS[lang];
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const running = motionAllowed && !paused;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setI((n) => (n + 1) % HERO_QUESTIONS.length), INTERVAL);
    return () => clearTimeout(timer);
  }, [i, running]);

  // The headline, subtitle and buttons are visible on the first paint (no entrance animation):
  // most visitors arrive from Instagram on phones and must see the offer at once.
  const enter = () => ({});
  // Only questions after the first one animate in; the first is shown as is.
  const [rotated, setRotated] = useState(false);
  useEffect(() => {
    if (i > 0) setRotated(true);
  }, [i]);
  const animateWords = motionAllowed && (i > 0 || rotated);

  const words = HERO_QUESTIONS[i].split(' ');

  return (
    <section id="top" aria-labelledby="hero-title" className="relative flex flex-col overflow-hidden pt-[calc(var(--nav-h)+20px)] landscape:min-h-[100svh]">
      {/* Pixel plus-sign field: folds into cyan minus signs around the pointer */}
      <PixelField
        animate={motionAllowed}
        className="absolute inset-0 z-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_38%,rgba(0,0,0,.35),#000_75%)]"
      />
      <div className="wrap relative z-[1] flex flex-col items-center text-center">
        {/* Main heading: hidden on screen, kept for search engines and screen readers */}
        <h1 id="hero-title" className="sr-only">
          <BrandName /> · {t('סרטונים קצרים לבעלי עסקים', 'Short-form video for business owners')}
        </h1>

        {/* Rotating question: words blur in one by one. Screen readers get the list once. */}
        <ul className="sr-only">
          {HERO_QUESTIONS.map((q) => <li key={q}>{q}</li>)}
        </ul>
        <div aria-hidden="true" className="mt-4 grid w-full max-w-[15em] text-[clamp(2.5rem,6.4vw,5.1rem)]">
          {/* invisible copies reserve the tallest question's height: no jump */}
          {HERO_QUESTIONS.map((q) => (
            <p key={q} className="display invisible col-start-1 row-start-1">{q}</p>
          ))}
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={`${lang}-${i}`}
              className="display col-start-1 row-start-1 self-center"
              exit={motionAllowed ? { opacity: 0, filter: 'blur(10px)', transition: { duration: 0.3 } } : { opacity: 0 }}
            >
              {words.map((w, n) => (
                <motion.span
                  key={n}
                  className="hero-word"
                  initial={animateWords ? { opacity: 0, y: 16, filter: 'blur(12px)' } : false}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.6, delay: 0.12 + n * 0.07, ease: EASE }}
                >
                  {w}
                  {n < words.length - 1 ? ' ' : ''}
                </motion.span>
              ))}
            </motion.p>
          </AnimatePresence>
        </div>

        <motion.p {...enter(0.25)} className="lead mt-6 max-w-[36em]">
          {t(
            'סרטונים קצרים שמביאים לעסק שלכם לקוחות חדשים: רילס, טיקטוק, שורטס ומודעות ממומנות שהופכים צופים לפניות, ופניות ללקוחות.',
            'Short-form videos that bring your business new customers: Reels, TikToks, Shorts and paid ads that turn viewers into leads, and leads into clients.'
          )}
        </motion.p>

        <motion.div {...enter(0.35)} className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <a {...whatsappLinkProps(whatsappHref(lang))} className="btn btn-primary">
            <WhatsAppIcon className="h-5 w-5" />
            {t('דברו איתנו בוואטסאפ', 'Message us on WhatsApp')}
            <span aria-hidden="true">{t('←', '→')}</span>
          </a>
          <a href="#work" className="btn btn-ghost">
            {t('לצפייה בעבודות', 'See our work')}
          </a>
        </motion.div>

        <motion.div {...enter(0.45)} className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-[#bdbdb8]"
            aria-label={
              running
                ? t('עצירת השאלות המתחלפות', 'Pause the rotating questions')
                : t('הפעלת השאלות המתחלפות', 'Play the rotating questions')
            }
            aria-pressed={!running}
          >
            {running ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
          </button>
          <div aria-hidden="true" className="flex items-center gap-1.5">
            {HERO_QUESTIONS.map((_, n) => (
              <span key={n} className={`h-1.5 rounded-full transition-all duration-500 ${n === i ? 'w-6 bg-ink' : 'w-1.5 bg-[#cfcfca]'}`} />
            ))}
          </div>
        </motion.div>
      </div>

      {/* 3D phones (the client's iPhone model), cut by the bottom of the screen */}
      {/* Upright screens: a strip with the desktop's proportions, so the fan looks the same everywhere */}
      <PhoneFan3D className="mt-10 aspect-[43/10] w-full landscape:mt-8 landscape:aspect-auto landscape:min-h-[170px] landscape:flex-[1_1_0px]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-paper to-transparent" />
    </section>
  );
}
