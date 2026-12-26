import { TESTIMONIALS } from '@/content/testimonials';
import { useSite } from '@/lib/site-state';
import VideoTile from '../VideoTile';

// While the list is empty: hidden on the live site, placeholder tiles in `npm run dev`.
const PREVIEW = Array.from({ length: 4 }, (_, n) => ({ name: `המלצה ${n + 1}`, nameEn: `Testimonial ${n + 1}`, business: '', url: '' }));

export default function Testimonials() {
  const { t } = useSite();
  const items = TESTIMONIALS.length ? TESTIMONIALS : import.meta.env.DEV ? PREVIEW : [];
  if (!items.length) return null;
  const isPreview = !TESTIMONIALS.length;

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="py-24 md:py-32">
      <div className="wrap">
        <div className="flex flex-col items-center text-center">
          <span className="badge">
            <span className="dot" aria-hidden="true" />
            {t('המלצות', 'Testimonials')}
          </span>
          <h2 id="reviews-title" className="section-title mt-6">
            {t('בעלי עסקים', 'Hear it from')} <span className="mark">{t('מספרים', 'business owners')}</span>
          </h2>
          <p className="lead mt-5 max-w-[30em]">{t('לחצו על מי שתרצו לשמוע.', "Tap anyone you'd like to hear from.")}</p>
        </div>

        <ul
          className={`mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:gap-5 max-md:[&>li:last-child:nth-child(odd)]:col-span-2 max-md:[&>li:last-child:nth-child(odd)]:mx-auto max-md:[&>li:last-child:nth-child(odd)]:w-[calc(50%-6px)] max-md:sm:[&>li:last-child:nth-child(odd)]:w-[calc(50%-8px)] ${
            items.length >= 4 ? 'lg:grid-cols-4' : items.length === 3 ? 'md:grid-cols-3' : ''
          }`}
        >
          {items.map((item, n) => {
            const name = t(item.name, item.nameEn || item.name);
            const business = t(item.business, item.businessEn || item.business);
            return (
              <li key={`${item.url}-${n}`}>
                <VideoTile item={item} index={n} placeholder={isPreview} label={business ? `${name}, ${business}` : name} />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
