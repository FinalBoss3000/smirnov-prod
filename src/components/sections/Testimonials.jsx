import { TESTIMONIALS } from '@/content/testimonials';
import VideoTile from '../VideoTile';

// While the list is empty: hidden on the live site, placeholder tiles in `npm run dev`.
const PREVIEW = Array.from({ length: 4 }, (_, n) => ({ name: `המלצה ${n + 1}`, business: '', url: '' }));

export default function Testimonials() {
  const items = TESTIMONIALS.length ? TESTIMONIALS : import.meta.env.DEV ? PREVIEW : [];
  if (!items.length) return null;
  const isPreview = !TESTIMONIALS.length;

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="py-24 md:py-32">
      <div className="wrap">
        <div className="flex flex-col items-center text-center">
          <span className="badge">
            <span className="dot" aria-hidden="true" />
            המלצות
          </span>
          <h2 id="reviews-title" className="section-title mt-6">
            בעלי עסקים <span className="mark">מספרים</span>
          </h2>
          <p className="lead mt-5 max-w-[30em]">לחצו על מי שתרצו לשמוע.</p>
        </div>

        <ul
          className={`mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:gap-5 ${
            items.length >= 4 ? 'lg:grid-cols-4' : items.length === 3 ? 'md:grid-cols-3' : ''
          }`}
        >
          {items.map((t, n) => (
            <li key={`${t.url}-${n}`}>
              <VideoTile item={t} index={n} placeholder={isPreview} label={t.business ? `${t.name}, ${t.business}` : t.name} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
