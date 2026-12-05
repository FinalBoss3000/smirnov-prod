import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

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

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [consent, setConsentState] = useState(readConsent);
  const [consentPanel, setConsentPanel] = useState(false);
  const [legal, setLegal] = useState(null); // 'privacy' | 'cookies' | 'accessibility' | 'terms'
  const [a11y, setA11yState] = useState(readA11y);
  const [systemReduced, setSystemReduced] = useState(
    () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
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
    }),
    [consent, saveConsent, consentPanel, legal, a11y, setA11y, systemReduced]
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside <SiteProvider>');
  return ctx;
}
