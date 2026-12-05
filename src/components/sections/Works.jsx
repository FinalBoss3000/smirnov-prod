import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { WORKS } from '@/content/works';
import { useSite } from '@/lib/site-state';
import VideoTile from '../VideoTile';

const AUTO_MS = 4500;

export default function Works() {
  const { motionAllowed } = useSite();
  const track = useRef(null);
  const section = useRef(null);
  const [index, setIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [playing, setPlaying] = useState(0);
  const [inView, setInView] = useState(false);

  const auto = motionAllowed && !userPaused && !hovered && playing === 0 && inView && WORKS.length > 1;

  // Which card sits at the start edge (right side in RTL)
  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    const cards = [...el.children];
    let best = 0;
    let bestDist = Infinity;
    cards.forEach((c, n) => {
      const d = Math.abs(c.getBoundingClientRect().right - (box.right - parseFloat(getComputedStyle(el).paddingRight)));
      if (d < bestDist) { bestDist = d; best = n; }
    });
    setIndex(best);
    const max = el.scrollWidth - el.clientWidth;
    const pos = Math.abs(el.scrollLeft);
    setAtStart(pos < 4);
    setAtEnd(pos > max - 4);
  }, []);

  const goTo = useCallback(
    (n) => {
      const el = track.current;
      if (!el) return;
      const cards = el.children;
      const target = cards[Math.max(0, Math.min(n, cards.length - 1))];
      if (!target) return;
      const pad = parseFloat(getComputedStyle(el).paddingRight);
      const delta = target.getBoundingClientRect().right - (el.getBoundingClientRect().right - pad);
      el.scrollBy({ left: delta, behavior: motionAllowed ? 'smooth' : 'auto' });
    },
    [motionAllowed]
  );

  useEffect(() => {
    measure();
    const el = track.current;
    el?.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      el?.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, [measure]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.5 });
    if (section.current) io.observe(section.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => goTo(atEnd ? 0 : index + 1), AUTO_MS);
    return () => clearTimeout(t);
  }, [auto, index, atEnd, goTo]);

  const onPlay = useCallback(() => setPlaying((p) => p + 1), []);
  const onStop = useCallback(() => setPlaying((p) => Math.max(0, p - 1)), []);

  return (
    <section ref={section} id="work" aria-labelledby="work-title" className="py-24 md:py-32">
      <div className="wrap flex flex-col items-center text-center">
        <span className="badge">
          <span className="dot" aria-hidden="true" />
          עבודות
        </span>
        <h2 id="work-title" className="section-title mt-6">
          עבודות שיצאו <span className="mark">מאיתנו</span>
        </h2>
        <p className="lead mt-5 max-w-[30em]">החליקו לצדדים ולחצו על סרטון כדי לצפות בו.</p>
      </div>

      <ul
        ref={track}
        aria-label="עבודות"
        className="bleed-track no-scrollbar mt-12 flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHovered(false)}
        onTouchStart={() => setUserPaused(true)}
      >
        {WORKS.map((w, n) => (
          <li
            key={`${w.url}-${n}`}
            className="work-card shrink-0 snap-start"
            aria-label={`${n + 1} מתוך ${WORKS.length}`}
          >
            <VideoTile item={w} label={w.title} index={n} onPlay={onPlay} onStop={onStop} />
          </li>
        ))}
      </ul>

      <div className="wrap mt-2 flex items-center justify-center gap-2" role="group" aria-label="שליטה בקרוסלת העבודות">
        <button type="button" onClick={() => goTo(index - 1)} disabled={atStart} className="round-btn" aria-label="לעבודה הקודמת">
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
        {motionAllowed && (
          <button
            type="button"
            onClick={() => setUserPaused((p) => !p)}
            className="round-btn"
            aria-pressed={userPaused}
            aria-label={userPaused ? 'הפעלת גלילה אוטומטית' : 'עצירת גלילה אוטומטית'}
          >
            {userPaused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
          </button>
        )}
        <button type="button" onClick={() => goTo(index + 1)} disabled={atEnd} className="round-btn" aria-label="לעבודה הבאה">
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
