import { useEffect, useRef, useState } from 'react';
import { useSite } from '@/lib/site-state';
import Sheet from './Sheet';

export default function CookieConsent() {
  const { consent, saveConsent, consentPanel, openConsentSettings, closeConsentSettings, openLegal, t } = useSite();
  const bar = useRef(null);
  // not in the build-time HTML (no JavaScript yet = the buttons could not work)
  const showBar = typeof window !== 'undefined' && !consent && !consentPanel;
  const [media, setMedia] = useState(!!consent?.media);

  useEffect(() => setMedia(!!consent?.media), [consent, consentPanel]);

  // Lift floating buttons above the bar while it is visible
  useEffect(() => {
    const root = document.documentElement;
    if (!showBar || !bar.current) {
      root.style.removeProperty('--cookie-h');
      return;
    }
    const ro = new ResizeObserver(([e]) => root.style.setProperty('--cookie-h', `${Math.ceil(e.target.getBoundingClientRect().height)}px`));
    ro.observe(bar.current);
    return () => {
      ro.disconnect();
      root.style.removeProperty('--cookie-h');
    };
  }, [showBar]);

  return (
    <>
      {showBar && (
        <div
          ref={bar}
          role="region"
          aria-label={t('הודעה על שימוש בעוגיות', 'Cookie notice')}
          data-lang-fade
          className="fixed inset-x-2 bottom-[calc(8px+env(safe-area-inset-bottom))] z-[70] mx-auto max-w-[920px] rounded-[var(--radius-sm)] border border-line bg-white shadow-lift sm:inset-x-3 sm:bottom-[calc(12px+env(safe-area-inset-bottom))]"
        >
          {/* Phones: a compact bottom bar (small text, one row of buttons). Larger screens: as before. */}
          <div className="flex flex-col gap-2 px-3 py-2.5 sm:gap-3 sm:p-5 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
            <p className="text-[0.78rem] leading-snug text-[#2b2b2b] sm:text-[0.95rem] sm:leading-relaxed">
              {t(
                'האתר שומר בדפדפן רק את הבחירות שלכם. סרטונים מרשתות חברתיות נטענים רק באישורכם, כי הם עשויים לשמור עוגיות. אין באתר כלי מעקב או פרסום.',
                'This site only saves your choices in your browser. Videos from social networks load only with your permission, because they may set cookies. There are no tracking or advertising tools on this site.'
              )}{' '}
              <button type="button" onClick={() => openLegal('cookies')} className="inline-flex min-h-[24px] items-center font-bold text-ink underline underline-offset-4 sm:min-h-[44px]">
                {t('מדיניות העוגיות', 'Cookie policy')}
              </button>
            </p>
            <div className="grid shrink-0 grid-cols-3 gap-1.5 sm:flex sm:gap-2">
              <button type="button" onClick={() => saveConsent(true)} className="btn btn-primary min-h-[40px] px-2 text-[0.85rem] sm:min-h-[44px] sm:px-5 sm:text-[0.95rem]">
                {t('אישור הכל', 'Accept all')}
              </button>
              <button type="button" onClick={() => saveConsent(false)} className="btn btn-ghost min-h-[40px] px-2 text-[0.85rem] sm:min-h-[44px] sm:px-5 sm:text-[0.95rem]">
                {t('רק הכרחי', 'Necessary only')}
              </button>
              <button type="button" onClick={openConsentSettings} className="btn btn-ghost min-h-[40px] px-2 text-[0.85rem] sm:min-h-[44px] sm:px-5 sm:text-[0.95rem]">
                {t('הגדרות', 'Settings')}
              </button>
            </div>
          </div>
        </div>
      )}

      <Sheet
        open={consentPanel}
        onOpenChange={(o) => (o ? openConsentSettings() : closeConsentSettings())}
        title={t('הגדרות עוגיות', 'Cookie settings')}
        footer={
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-primary min-h-[44px] px-5 text-[0.95rem]" onClick={() => saveConsent(media)}>
              {t('שמירת הבחירה', 'Save my choice')}
            </button>
            <button type="button" className="btn btn-ghost min-h-[44px] px-5 text-[0.95rem]" onClick={() => saveConsent(true)}>
              {t('אישור הכל', 'Accept all')}
            </button>
          </div>
        }
      >
        <div className="space-y-5 text-[0.98rem] leading-relaxed text-[#2b2b2b]">
          <div className="rounded-2xl border border-line p-4">
            <div className="flex items-center justify-between gap-4">
              <p className="font-bold">{t('הכרחי', 'Necessary')}</p>
              <span className="text-sm text-muted">{t('תמיד פעיל', 'Always on')}</span>
            </div>
            <p className="mt-2">
              {t(
                'שמירת בחירת העוגיות, הגדרות הנגישות ושפת האתר בדפדפן שלכם, כדי שלא נשאל שוב בכל ביקור.',
                "Saves your cookie choice, accessibility settings and site language in your browser, so we don't ask again on every visit."
              )}
            </p>
          </div>
          <div className="rounded-2xl border border-line p-4">
            <label className="flex cursor-pointer items-center justify-between gap-4">
              <span className="font-bold">{t('תוכן מדיה חיצוני', 'External media')}</span>
              <input
                type="checkbox"
                role="switch"
                checked={media}
                onChange={(e) => setMedia(e.target.checked)}
                className="h-6 w-6 accent-[#0a0a0a]"
                aria-describedby="media-desc"
              />
            </label>
            <p id="media-desc" className="mt-2">
              {t(
                'הצגת סרטונים מ-Instagram, TikTok, YouTube, Wistia, Vimeo ו-Google Drive. השירותים האלה עשויים לשמור עוגיות ולקבל את כתובת ה-IP שלכם. כבוי: כל סרטון יבקש אישור לפני שייטען.',
                'Shows videos from Instagram, TikTok, YouTube, Wistia, Vimeo and Google Drive. These services may set cookies and receive your IP address. Off: each video asks for permission before it loads.'
              )}
            </p>
          </div>
          <p>
            {t('אין באתר עוגיות סטטיסטיקה, פרסום או מעקב.', 'There are no analytics, advertising or tracking cookies on this site.')}{' '}
            <button type="button" onClick={() => openLegal('cookies')} className="font-bold text-ink underline underline-offset-4">
              {t('למדיניות העוגיות המלאה', 'Read the full cookie policy')}
            </button>
          </p>
        </div>
      </Sheet>
    </>
  );
}
