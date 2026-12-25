// Small UI illustrations for the service cards (decorative, hidden from screen readers).
import { Heart } from 'lucide-react';
import { useSite } from '@/lib/site-state';

const bar = (w, c = 'bg-[#e9e9e5]') => <div className={`h-2 rounded-full ${c}`} style={{ width: w }} />;

export function ScriptMock() {
  const { t } = useSite();
  const parts = [
    [t('הוק', 'Hook'), t('0–3 שניות', '0–3 sec'), ['90%', '65%']],
    [t('הבעיה', 'The problem'), '', ['80%', '50%']],
    [t('הפתרון', 'The solution'), '', ['85%', '70%', '40%']],
    [t('קריאה לפעולה', 'Call to action'), '', ['60%']],
  ];
  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-[320px] -rotate-[2deg] rounded-[20px] border border-line bg-white p-5 shadow-lift">
      <div className="flex items-center justify-between">
        <p className="text-[0.85rem] font-extrabold">{t('תסריט · סרטון 01', 'Script · Video 01')}</p>
        <span className="rounded-full bg-[var(--cyan-soft)] px-2 py-0.5 text-[0.65rem] font-bold">{t('טיוטה', 'Draft')}</span>
      </div>
      <div className="mt-4 space-y-3.5">
        {parts.map(([t, s, lines], n) => (
          <div key={t} className="flex gap-3">
            <span className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${n === 0 ? 'bg-brand' : 'bg-ink'}`} />
            <div className="flex-1 space-y-1.5">
              <p className="text-[0.75rem] font-bold">
                {t} {s && <span className="font-normal text-muted">· {s}</span>}
              </p>
              {lines.map((w, k) => <div key={k}>{bar(w)}</div>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TimelineMock() {
  const { t } = useSite();
  const clips = [18, 26, 14, 22, 20];
  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-[380px] rounded-[22px] bg-ink p-4 shadow-lift">
      <div className="flex gap-3">
        <div className="relative aspect-[9/16] w-[30%] overflow-hidden rounded-xl bg-[radial-gradient(100%_80%_at_50%_10%,#1c4450,#0b0b0c_70%)]">
          <span className="absolute inset-x-2 bottom-3 rounded bg-white px-1 py-0.5 text-center text-[0.55rem] font-bold text-ink">{t('כתובית', 'Caption')}</span>
          <Heart className="absolute end-1.5 top-1.5 h-3 w-3 text-white/80" />
        </div>
        <div className="flex-1 space-y-2 pt-1">
          {bar('70%', 'bg-white/25')}
          {bar('45%', 'bg-white/15')}
          <div className="flex gap-1 pt-2">
            {['#00D9FF', '#ffffff', '#5c5c5c'].map((c) => (
              <span key={c} className="h-4 w-4 rounded-full border border-white/20" style={{ background: c }} />
            ))}
          </div>
        </div>
      </div>
      <div className="relative mt-4 space-y-1.5">
        <div className="flex gap-1">
          {clips.map((w, n) => (
            <div key={n} className={`h-7 rounded-md ${n === 2 ? 'bg-brand' : 'bg-white/80'}`} style={{ width: `${w}%` }} />
          ))}
        </div>
        <div className="flex gap-1">
          {[30, 20, 35].map((w, n) => (
            <div key={n} className="h-4 rounded bg-white/25" style={{ width: `${w}%`, marginInlineStart: n ? '4%' : 0 }} />
          ))}
        </div>
        <div className="flex h-5 items-center gap-[2px] overflow-hidden">
          {Array.from({ length: 60 }).map((_, n) => (
            <span key={n} className="w-[3px] shrink-0 rounded-full bg-white/35" style={{ height: `${30 + ((n * 37) % 70)}%` }} />
          ))}
        </div>
        <div className="absolute -top-1 bottom-0 start-[46%] w-[2px] rounded-full bg-brand" />
      </div>
    </div>
  );
}
