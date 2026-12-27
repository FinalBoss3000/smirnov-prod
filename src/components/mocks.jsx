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
