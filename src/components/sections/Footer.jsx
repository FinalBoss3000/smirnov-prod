import { CONTACT_EMAIL, INSTAGRAM_URL, TIKTOK_URL, whatsappHref } from '@/content/site';
import { useSite } from '@/lib/site-state';
import { BrandName, whatsappLinkProps } from '../brand';

export default function Footer() {
  const { openLegal, openConsentSettings } = useSite();
  const legal = [
    ['privacy', 'מדיניות פרטיות'],
    ['cookies', 'מדיניות עוגיות'],
    ['accessibility', 'הצהרת נגישות'],
    ['terms', 'תנאי שימוש'],
  ];

  return (
    <footer className="pb-28 pt-12 md:pb-14">
      <div className="wrap flex flex-col items-center text-center">
        <picture>
          <source srcSet="/brand/logo-holo-720.webp" type="image/webp" />
          <img
            src="/brand/logo-holo-720.png"
            alt=""
            width="720"
            height="301"
            decoding="async"
            data-keep-color
            className="holo w-[200px]"
          />
        </picture>
        <p className="mt-5 max-w-[28em] text-[0.98rem] text-muted">
          <strong className="font-bold text-ink">ה-zzz בלוגו הוא בשבילכם.</strong> אתם ישנים בשקט, אנחנו דואגים לתוכן.
        </p>

        <nav aria-label="יצירת קשר" className="mt-8">
          <ul className="flex flex-wrap items-center justify-center gap-x-6">
            <li><a {...whatsappLinkProps(whatsappHref())} className="footer-link">וואטסאפ</a></li>
            <li><a href={`mailto:${CONTACT_EMAIL}`} className="footer-link" dir="ltr">{CONTACT_EMAIL}</a></li>
            {INSTAGRAM_URL && (
              <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="footer-link">Instagram<span className="sr-only"> (נפתח בחלון חדש)</span></a></li>
            )}
            {TIKTOK_URL && (
              <li><a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="footer-link">TikTok<span className="sr-only"> (נפתח בחלון חדש)</span></a></li>
            )}
          </ul>
        </nav>

        <nav aria-label="מידע משפטי" className="mt-2">
          <ul className="flex flex-wrap items-center justify-center gap-x-6">
            {legal.map(([k, label]) => (
              <li key={k}>
                <button type="button" onClick={() => openLegal(k)} className="footer-link">{label}</button>
              </li>
            ))}
            <li>
              <button type="button" onClick={openConsentSettings} className="footer-link">הגדרות עוגיות</button>
            </li>
          </ul>
        </nav>

        <p className="mt-6 text-sm text-muted">
          © {new Date().getFullYear()} <BrandName /> כל הזכויות שמורות.
        </p>
      </div>
    </footer>
  );
}
