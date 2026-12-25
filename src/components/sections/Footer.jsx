import { INSTAGRAM_URL, TIKTOK_URL } from '@/content/site';
import { useSite } from '@/lib/site-state';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { BrandName } from '../brand';

/** The holographic logo as a sticker: drag it anywhere, let go and it springs back as if on a string. */
function LogoSticker() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  // tilts with the pull, like a sticker hanging from its string
  const rotate = useTransform(x, [-300, 300], [-14, 14]);
  return (
    <motion.div
      drag
      dragSnapToOrigin
      dragElastic={1}
      dragMomentum
      dragTransition={{ bounceStiffness: 320, bounceDamping: 9 }}
      whileHover={{ scale: 1.03 }}
      whileDrag={{ scale: 1.08, cursor: 'grabbing' }}
      style={{ x, y, rotate }}
      className="relative z-10 cursor-grab touch-none select-none"
    >
      <picture>
        <source srcSet="/brand/logo-holo-720.webp" type="image/webp" />
        <img
          src="/brand/logo-holo-720.png"
          alt=""
          width="720"
          height="301"
          decoding="async"
          draggable={false}
          data-keep-color
          className="holo pointer-events-none w-[200px] drop-shadow-[0_10px_18px_rgba(0,0,0,.12)]"
        />
      </picture>
    </motion.div>
  );
}

export default function Footer() {
  const { openLegal, openConsentSettings, t } = useSite();
  const legal = [
    ['privacy', t('מדיניות פרטיות', 'Privacy policy')],
    ['cookies', t('מדיניות עוגיות', 'Cookie policy')],
    ['accessibility', t('הצהרת נגישות', 'Accessibility statement')],
    ['terms', t('תנאי שימוש', 'Terms of use')],
  ];
  const newWindow = t(' (נפתח בחלון חדש)', ' (opens in a new window)');

  return (
    <footer className="pb-28 pt-12 md:pb-14">
      <div className="wrap flex flex-col items-center text-center">
        <LogoSticker />
        <p className="mt-5 max-w-[28em] text-[0.98rem] text-muted">
          <strong className="font-bold text-ink">
            {t('אתם ישנים בשקט, אנחנו דואגים לתוכן.', 'You sleep easy. We take care of the content.')}
          </strong>
        </p>

        {/* WhatsApp and email are not repeated here: they are in the contact form section */}
        {(INSTAGRAM_URL || TIKTOK_URL) && (
        <nav aria-label={t('רשתות חברתיות', 'Social media')} className="mt-8">
          <ul className="flex flex-wrap items-center justify-center gap-x-6">
            {INSTAGRAM_URL && (
              <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="footer-link">Instagram<span className="sr-only">{newWindow}</span></a></li>
            )}
            {TIKTOK_URL && (
              <li><a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="footer-link">TikTok<span className="sr-only">{newWindow}</span></a></li>
            )}
          </ul>
        </nav>
        )}

        <nav aria-label={t('מידע משפטי', 'Legal')} className="mt-8">
          <ul className="flex flex-wrap items-center justify-center gap-x-6">
            {legal.map(([k, label]) => (
              <li key={k}>
                <button type="button" onClick={() => openLegal(k)} className="footer-link">{label}</button>
              </li>
            ))}
            <li>
              <button type="button" onClick={openConsentSettings} className="footer-link">{t('הגדרות עוגיות', 'Cookie settings')}</button>
            </li>
          </ul>
        </nav>

        <p className="mt-6 text-sm text-muted">
          © {new Date().getFullYear()} <BrandName /> {t('כל הזכויות שמורות.', 'All rights reserved.')}
        </p>
      </div>
    </footer>
  );
}
