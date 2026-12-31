import { createContext, useCallback, useContext, useEffect, useMemo, useState, useRef } from 'react';

/* ─────────────  Consent (cookies / third-party media)  ─────────────
   necessary: always on (consent choice + accessibility preferences, kept in localStorage)
   media:     embedded videos from Instagram, TikTok, YouTube, Wistia, Vimeo, Google Drive
   No analytics or advertising tools are installed on the site.               */

const CONSENT_KEY = 'deymzzz-consent';
const CONSENT_VERSION = 1;

function readConsent() {
  try {
    const raw = JSON.parse(localStorage.getItem(CONSENT_KEY) || 'null');
    if (raw && raw.v === CONSENT_VERSION) return raw;
  } catch { /* corrupted storage: ask again */ }
  return null;
}

/* ─────────────  Accessibility preferences  ───────────── */

const A11Y_KEY = 'deymzzz-a11y';
export const A11Y_DEFAULTS = {
  textSize: 0, // 0 | 1 | 2
  contrast: false,
  grayscale: false,
  links: false,
  readableFont: false,
  spacing: false,
  stopMotion: false,
  bigCursor: false,
  readingGuide: false,
};

function readA11y() {
  try {
    return { ...A11Y_DEFAULTS, ...JSON.parse(localStorage.getItem(A11Y_KEY) || '{}') };
  } catch {
    return { ...A11Y_DEFAULTS };
  }
}

/* ─────────────  Language (Hebrew default, English optional)  ─────────────
   Kept in localStorage; a ?lang=en / ?lang=he link overrides it.        */

const LANG_KEY = 'deymzzz-lang';
const META = {
  he: {
    title: 'deymzzz prod. | סרטונים קצרים לבעלי עסקים',
    description:
      'דאיימז פרודקשן (deymzzz prod.) — סרטונים קצרים שמביאים לעסק לקוחות: תוכן אורגני, מודעות ממומנות, צילום, תסריטים, קופירייטינג ושדרוג עמוד האינסטגרם.',
  },
  en: {
    title: 'deymzzz prod. | Short-form video for business owners',
    description:
      'deymzzz prod. creates short-form videos that bring businesses new customers: organic content, paid ads, filming, scripts, copywriting and Instagram profile upgrades.',
  },
};

function readLang() {
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q === 'en' || q === 'he') return q;
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'he') return saved;
  } catch { /* storage blocked: default */ }
  return 'he';
}

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [consent, setConsentState] = useState(readConsent);
  const [consentPanel, setConsentPanel] = useState(false);
  const [legal, setLegal] = useState(null); // 'privacy' | 'cookies' | 'accessibility' | 'terms'
  const [a11y, setA11yState] = useState(readA11y);
  const [lang, setLangState] = useState(readLang);
  const [systemReduced, setSystemReduced] = useState(
    () => (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) || false
  );

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    const on = (e) => setSystemReduced(e.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  const saveConsent = useCallback((media) => {
    const value = { v: CONSENT_VERSION, necessary: true, media: !!media, date: new Date().toISOString() };
    localStorage.setItem(CONSENT_KEY, JSON.stringify(value));
    setConsentState(value);
    setConsentPanel(false);
  }, []);

  const setA11y = useCallback((patch) => {
    setA11yState((prev) => {
      const next = patch === 'reset' ? { ...A11Y_DEFAULTS } : { ...prev, ...patch };
      localStorage.setItem(A11Y_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  // Switching language: the page fades out, the language (and direction) changes while
  // it is hidden, then it fades back in. The switch's own knob keeps sliding meanwhile.
  const langTimers = useRef([]);
  const setLang = useCallback((next) => {
    const h = document.documentElement;
    const reduced =
      h.classList.contains('a11y-stop-motion') || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    langTimers.current.forEach(clearTimeout);
    langTimers.current = [];
    if (reduced) {
      h.classList.remove('lang-anim', 'lang-out');
      setLangState(next);
    } else {
      h.classList.add('lang-anim', 'lang-out');
      langTimers.current.push(
        setTimeout(() => {
          setLangState(next);
          requestAnimationFrame(() =>
            requestAnimationFrame(() => {
              h.classList.remove('lang-out');
              langTimers.current.push(setTimeout(() => h.classList.remove('lang-anim'), 400));
            })
          );
        }, 180)
      );
    }
    try { localStorage.setItem(LANG_KEY, next); } catch { /* ignore */ }
    const url = new URL(window.location.href);
    if (next === 'en') url.searchParams.set('lang', 'en');
    else url.searchParams.delete('lang');
    history.replaceState(null, '', url.pathname + url.search + url.hash);
  }, []);

  // Language and direction of the whole page, plus the title and description
  useEffect(() => {
    const h = document.documentElement;
    h.lang = lang;
    h.dir = lang === 'he' ? 'rtl' : 'ltr';
    document.title = META[lang].title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', META[lang].description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', META[lang].title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', META[lang].description);
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', lang === 'he' ? 'he_IL' : 'en_US');
  }, [lang]);

  // Reflect accessibility preferences as classes on <html>
  useEffect(() => {
    const h = document.documentElement;
    h.classList.toggle('a11y-text-1', a11y.textSize === 1);
    h.classList.toggle('a11y-text-2', a11y.textSize === 2);
    h.classList.toggle('a11y-contrast', a11y.contrast);
    h.classList.toggle('a11y-links', a11y.links);
    h.classList.toggle('a11y-font', a11y.readableFont);
    h.classList.toggle('a11y-spacing', a11y.spacing);
    h.classList.toggle('a11y-stop-motion', a11y.stopMotion);
    h.classList.toggle('a11y-cursor', a11y.bigCursor);
  }, [a11y]);

  // Open legal documents from links like #privacy
  useEffect(() => {
    const fromHash = () => {
      const key = window.location.hash.replace('#', '');
      if (['privacy', 'cookies', 'accessibility', 'terms'].includes(key)) setLegal(key);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const value = useMemo(
    () => ({
      consent,
      mediaAllowed: !!consent?.media,
      saveConsent,
      consentPanel,
      openConsentSettings: () => setConsentPanel(true),
      closeConsentSettings: () => setConsentPanel(false),
      legal,
      openLegal: setLegal,
      closeLegal: () => {
        setLegal(null);
        if (['#privacy', '#cookies', '#accessibility', '#terms'].includes(window.location.hash)) {
          history.replaceState(null, '', window.location.pathname + window.location.search);
        }
      },
      a11y,
      setA11y,
      motionAllowed: !systemReduced && !a11y.stopMotion,
      lang,
      setLang,
      rtl: lang === 'he',
      /** Pick the text for the current language: t('שלום', 'Hello') */
      t: (he, en) => (lang === 'en' ? en : he),
    }),
    [consent, saveConsent, consentPanel, legal, a11y, setA11y, systemReduced, lang, setLang]
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside <SiteProvider>');
  return ctx;
}
