import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from '../brand';
import { TESTIMONIALS } from '@/content/testimonials';
import { useSite } from '@/lib/site-state';

const showTestimonials = TESTIMONIALS.length > 0 || import.meta.env.DEV;

/** Hebrew / English switch: two buttons on a pill, the active one under a sliding cyan knob. */
function LangSwitch() {
  const { lang, setLang } = useSite();
  const opts = [
    { id: 'he', label: 'עב', name: 'עברית' },
    { id: 'en', label: 'EN', name: 'English' },
  ];
  return (
    <div
      role="group"
      aria-label={lang === 'he' ? 'שפת האתר' : 'Site language'}
      dir="ltr"
      className="relative grid shrink-0 grid-cols-2 rounded-full border border-white/15 bg-white/5 p-[3px]"
    >
      <span
        aria-hidden="true"
        className={`absolute bottom-[3px] top-[3px] w-[calc(50%-3px)] rounded-full bg-brand transition-transform duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none ${
          lang === 'he' ? 'translate-x-0' : 'translate-x-full'
        } left-[3px]`}
      />
      {opts.map((o) => (
        <button
          key={o.id}
          type="button"
          lang={o.id}
          aria-pressed={lang === o.id}
          aria-label={o.name}
          onClick={() => setLang(o.id)}
          className={`relative z-[1] flex h-9 min-w-[38px] items-center justify-center rounded-full px-2 text-[0.8rem] font-extrabold transition-colors ${
            lang === o.id ? 'text-black' : 'text-white/75 hover:text-white'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export default function Navbar() {
  const { t } = useSite();
  const LINKS = [
    { label: t('מה אנחנו עושים', 'What we do'), href: '#about' },
    { label: t('עבודות', 'Work'), href: '#work' },
    ...(showTestimonials ? [{ label: t('המלצות', 'Testimonials'), href: '#reviews' }] : []),
    { label: t('שאלות', 'FAQ'), href: '#faq' },
  ];
  const [open, setOpen] = useState(false);
  const menuBtn = useRef(null);
  const panel = useRef(null);

  // Mobile menu: lock scroll, close on Escape, keep focus inside
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    panel.current?.querySelector('a')?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuBtn.current?.focus();
      }
      if (e.key === 'Tab' && panel.current) {
        const items = [menuBtn.current, ...panel.current.querySelectorAll('a')];
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-4">
      <div className="on-dark pointer-events-auto flex w-full max-w-[760px] items-center justify-between gap-3 rounded-full bg-ink py-2 pe-2 ps-4 shadow-lift sm:ps-5">
        <a href="#top" className="shrink-0" aria-label={t('deymzzz prod. — לראש העמוד', 'deymzzz prod. — back to top')}>
          <Logo className="h-8 w-auto sm:h-9" width={120} eager />
        </a>

        <nav aria-label={t('ניווט ראשי', 'Main navigation')} className="hidden flex-1 md:block">
          <ul className="flex items-center justify-evenly gap-1">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full px-3 text-[0.95rem] font-medium text-white/80 transition-colors hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <LangSwitch />
          <a href="#contact" className="btn btn-primary btn-sm hidden px-4 min-[370px]:inline-flex sm:px-5">
            {t('בואו נדבר', "Let's talk")}
            <span aria-hidden="true" className="hidden sm:inline">{t('←', '→')}</span>
          </a>
          <button
            ref={menuBtn}
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/10 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t('סגירת התפריט', 'Close menu') : t('פתיחת התפריט', 'Open menu')}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile: menu card under the pill */}
      <div
        id="mobile-menu"
        ref={panel}
        hidden={!open}
        className="pointer-events-auto fixed inset-x-3 top-[84px] rounded-[var(--radius)] bg-white p-3 shadow-lift md:hidden"
      >
        <nav aria-label={t('ניווט ראשי', 'Main navigation')}>
          <ul>
            {[...LINKS, { label: t('צור קשר', 'Contact'), href: '#contact' }].map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[56px] items-center rounded-2xl px-4 text-xl font-bold hover:bg-paper"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
