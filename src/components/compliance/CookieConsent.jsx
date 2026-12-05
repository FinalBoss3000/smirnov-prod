import { useEffect, useRef, useState } from 'react';
import { useSite } from '@/lib/site-state';
import Sheet from './Sheet';

export default function CookieConsent() {
  const { consent, saveConsent, consentPanel, openConsentSettings, closeConsentSettings, openLegal } = useSite();
  const bar = useRef(null);
  const showBar = !consent && !consentPanel;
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
          aria-label="הודעה על שימוש בעוגיות"
          className="fixed inset-x-3 bottom-[calc(12px+env(safe-area-inset-bottom))] z-[70] mx-auto max-w-[920px] rounded-[var(--radius-sm)] border border-line bg-white shadow-lift"
        >
          <div className="flex flex-col gap-3 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
            <p className="text-[0.95rem] leading-relaxed text-[#2b2b2b]">
              האתר שומר בדפדפן רק את הבחירות שלכם. סרטונים מרשתות חברתיות נטענים רק באישורכם, כי הם עשויים לשמור עוגיות. אין באתר כלי מעקב או פרסום.{' '}
              <button type="button" onClick={() => openLegal('cookies')} className="inline-flex min-h-[44px] items-center font-bold text-ink underline underline-offset-4">
                מדיניות העוגיות
              </button>
            </p>
            <div className="grid shrink-0 grid-cols-3 gap-2 sm:flex">
              <button type="button" onClick={() => saveConsent(true)} className="btn btn-primary min-h-[44px] px-3 text-[0.95rem] sm:px-5">
                אישור הכל
              </button>
              <button type="button" onClick={() => saveConsent(false)} className="btn btn-ghost min-h-[44px] px-3 text-[0.95rem] sm:px-5">
                רק הכרחי
              </button>
              <button type="button" onClick={openConsentSettings} className="btn btn-ghost min-h-[44px] px-3 text-[0.95rem] sm:px-5">
                הגדרות
              </button>
            </div>
          </div>
        </div>
      )}

      <Sheet
        open={consentPanel}
        onOpenChange={(o) => (o ? openConsentSettings() : closeConsentSettings())}
        title="הגדרות עוגיות"
        footer={
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-primary min-h-[44px] px-5 text-[0.95rem]" onClick={() => saveConsent(media)}>
              שמירת הבחירה
            </button>
            <button type="button" className="btn btn-ghost min-h-[44px] px-5 text-[0.95rem]" onClick={() => saveConsent(true)}>
              אישור הכל
            </button>
          </div>
        }
      >
        <div className="space-y-5 text-[0.98rem] leading-relaxed text-[#2b2b2b]">
          <div className="rounded-2xl border border-line p-4">
            <div className="flex items-center justify-between gap-4">
              <p className="font-bold">הכרחי</p>
              <span className="text-sm text-muted">תמיד פעיל</span>
            </div>
            <p className="mt-2">שמירת בחירת העוגיות והגדרות הנגישות שלכם בדפדפן, כדי שלא נשאל שוב בכל ביקור.</p>
          </div>
          <div className="rounded-2xl border border-line p-4">
            <label className="flex cursor-pointer items-center justify-between gap-4">
              <span className="font-bold">תוכן מדיה חיצוני</span>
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
              הצגת סרטונים מ-Instagram, TikTok, YouTube, Wistia, Vimeo ו-Google Drive. השירותים האלה עשויים לשמור עוגיות
              ולקבל את כתובת ה-IP שלכם. כבוי: כל סרטון יבקש אישור לפני שייטען.
            </p>
          </div>
          <p>
            אין באתר עוגיות סטטיסטיקה, פרסום או מעקב.{' '}
            <button type="button" onClick={() => openLegal('cookies')} className="font-bold text-ink underline underline-offset-4">
              למדיניות העוגיות המלאה
            </button>
          </p>
        </div>
      </Sheet>
    </>
  );
}
