import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from '../brand';
import { TESTIMONIALS } from '@/content/testimonials';

const showTestimonials = TESTIMONIALS.length > 0 || import.meta.env.DEV;

const LINKS = [
  { label: 'מה אנחנו עושים', href: '#about' },
  { label: 'עבודות', href: '#work' },
  ...(showTestimonials ? [{ label: 'המלצות', href: '#reviews' }] : []),
  { label: 'שאלות', href: '#faq' },
];

export default function Navbar() {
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
      <div className="on-dark pointer-events-auto flex w-full max-w-[640px] items-center justify-between gap-4 rounded-full bg-ink py-2 pe-2 ps-4 shadow-lift sm:ps-5">
        <a href="#top" className="shrink-0" aria-label="deymzzz prod. — לראש העמוד">
          <Logo className="h-8 w-auto sm:h-9" width={120} eager />
        </a>

        <nav aria-label="ניווט ראשי" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="inline-flex min-h-[44px] items-center rounded-full px-3 text-[0.95rem] font-medium text-white/80 transition-colors hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <a href="#contact" className="btn btn-primary btn-sm px-4 sm:px-5">
            בואו נדבר
            <span aria-hidden="true" className="hidden sm:inline">←</span>
          </a>
          <button
            ref={menuBtn}
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/10 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'סגירת התפריט' : 'פתיחת התפריט'}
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
        <nav aria-label="ניווט ראשי">
          <ul>
            {[...LINKS, { label: 'צור קשר', href: '#contact' }].map((l) => (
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
