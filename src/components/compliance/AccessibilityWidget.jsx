import { useEffect, useRef, useState } from 'react';
import { useSite } from '@/lib/site-state';
import Sheet from './Sheet';

const TOGGLES = [
  { key: 'contrast', label: 'ניגודיות גבוהה', en: 'High contrast', icon: 'M12 3a9 9 0 1 0 0 18zM12 3a9 9 0 0 1 0 18' },
  { key: 'grayscale', label: 'גווני אפור', en: 'Grayscale', icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z' },
  { key: 'links', label: 'הדגשת קישורים', en: 'Highlight links', icon: 'M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7' },
  { key: 'readableFont', label: 'גופן קריא', en: 'Readable font', icon: 'M4 20 12 4l8 16M7 14h10' },
  { key: 'spacing', label: 'ריווח טקסט', en: 'Text spacing', icon: 'M3 4v16M21 4v16M7 12h10M7 12l3-3M7 12l3 3M17 12l-3-3M17 12l-3 3' },
  { key: 'stopMotion', label: 'עצירת אנימציות', en: 'Stop animations', icon: 'M7 4h3v16H7zM14 4h3v16h-3z' },
  { key: 'bigCursor', label: 'סמן גדול', en: 'Big cursor', icon: 'M5 3l14 9-7 1-4 7z' },
  { key: 'readingGuide', label: 'סרגל קריאה', en: 'Reading guide', icon: 'M3 12h18M3 6h18M3 18h18' },
];

export default function AccessibilityWidget() {
  const { a11y, setA11y, openLegal, t } = useSite();
  const [open, setOpen] = useState(false);
  const guide = useRef(null);

  useEffect(() => {
    if (!a11y.readingGuide) return;
    const move = (e) => {
      if (guide.current) guide.current.style.transform = `translateY(${e.clientY - 6}px)`;
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [a11y.readingGuide]);

  const textLabels = [t('רגיל', 'Normal'), t('גדול', 'Large'), t('גדול מאוד', 'Extra large')];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        data-lang-fade
          // Phones/tablets: a round 48px button in the bottom corner opposite WhatsApp (lifted above the
          // cookie bar like it), so it never sits over body text. Wide screens: the tab on the side margin.
          className="float-btn start-4 !h-12 !w-12 bg-ink text-white xl:!bottom-auto xl:start-0 xl:top-1/2 xl:!h-12 xl:!w-11 xl:-translate-y-1/2 xl:rounded-e-2xl xl:rounded-s-none xl:transition-[width] xl:duration-200 xl:hover:!w-14 xl:hover:-translate-y-1/2"
        aria-label={t('תפריט נגישות', 'Accessibility menu')}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="4.5" r="2" fill="currentColor" stroke="none" />
          <path d="M5 9.5h14M12 7v8.5M12 15.5 8 21M12 15.5 16 21" />
        </svg>
      </button>

      {a11y.grayscale && <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[55] backdrop-grayscale" />}
      {a11y.readingGuide && (
        <div ref={guide} aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[56] h-3 border-y-2 border-[#ffeb3b] bg-[#ffeb3b]/25" />
      )}

      <Sheet
        open={open}
        onOpenChange={setOpen}
        side="start"
        title={t('תפריט נגישות', 'Accessibility menu')}
        footer={
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button type="button" className="btn btn-ghost min-h-[44px] px-5 text-[0.95rem]" onClick={() => setA11y('reset')}>
              {t('איפוס הגדרות', 'Reset settings')}
            </button>
            <button
              type="button"
              className="footer-link font-bold text-ink underline underline-offset-4"
              onClick={() => {
                setOpen(false);
                openLegal('accessibility');
              }}
            >
              {t('הצהרת נגישות', 'Accessibility statement')}
            </button>
          </div>
        }
      >
        <fieldset>
          <legend className="font-bold">{t('גודל טקסט', 'Text size')}: {textLabels[a11y.textSize]}</legend>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {textLabels.map((l, n) => (
              <button
                key={l}
                type="button"
                aria-pressed={a11y.textSize === n}
                onClick={() => setA11y({ textSize: n })}
                className="a11y-tile justify-center"
                style={{ fontSize: `${0.95 + n * 0.15}rem` }}
              >
                {t('א', 'A')}
                <span className="sr-only">{l}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-6 grid grid-cols-2 gap-2">
          {TOGGLES.map((tg) => (
            <button
              key={tg.key}
              type="button"
              aria-pressed={!!a11y[tg.key]}
              onClick={() => setA11y({ [tg.key]: !a11y[tg.key] })}
              className="a11y-tile"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={tg.icon} />
              </svg>
              <span>{t(tg.label, tg.en)}</span>
            </button>
          ))}
        </div>

        <p className="mt-6 text-sm leading-relaxed text-muted">
          {t(
            'ההגדרות נשמרות בדפדפן שלכם. אפשר גם להגדיל את התצוגה עם Ctrl ו-+ (במק: Cmd ו-+), ולנווט במקלדת עם Tab.',
            'Your settings are saved in your browser. You can also zoom in with Ctrl and + (Mac: Cmd and +), and navigate with the Tab key.'
          )}
        </p>
      </Sheet>
    </>
  );
}
