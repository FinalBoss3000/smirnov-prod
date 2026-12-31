import { useEffect, useRef, useState } from 'react';
import { Play, Sparkle } from 'lucide-react';
import { FOUNDER } from '@/content/founder';
import { useSite } from '@/lib/site-state';

/* The founder: photo, a short bio and how he works. Text and photo come from
   src/content/founder.js. An intro video (vertical 9:16) appears by itself once
   public/videos/founder-intro.mp4 exists; it is only looked for when the section
   scrolls near, and only loaded when the visitor presses play. */

function useVideoAvailable(src, ref) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!src || !el || typeof IntersectionObserver === 'undefined') return;
    let cancelled = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        fetch(src, { method: 'HEAD' })
          .then((r) => {
            if (!cancelled && r.ok && (r.headers.get('content-type') || '').startsWith('video/')) setOk(true);
          })
          .catch(() => {});
      },
      { rootMargin: '400px' }
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, [src, ref]);
  return ok;
}

function IntroVideo({ t, lang }) {
  const [playing, setPlaying] = useState(false);
  const { src, poster, label } = FOUNDER.video;
  return (
    <div className="absolute -bottom-6 end-[-6%] w-[42%] overflow-hidden rounded-[18px] border-4 border-white bg-ink shadow-lift sm:end-[-10%]">
      <div className="relative aspect-[9/16]">
        {playing ? (
          <video src={src} poster={poster} controls autoPlay playsInline className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={label[lang]}
            className="group absolute inset-0 grid place-items-center"
          >
            <img src={poster} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
            <span className="relative grid h-12 w-12 place-items-center rounded-full bg-brand text-black shadow-[0_10px_30px_-8px_rgba(0,217,255,0.7)] transition-transform duration-300 group-hover:scale-110">
              <Play className="h-5 w-5 translate-x-[1px] fill-current" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

export default function Founder() {
  const { lang, t } = useSite();
  const ref = useRef(null);
  const hasVideo = useVideoAvailable(FOUNDER.video.src, ref);
  const h = FOUNDER.heading[lang];

  return (
    <section id="founder" ref={ref} aria-labelledby="founder-title" className="py-24 md:py-32">
      <div className="wrap grid items-center gap-14 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-16">
        <div>
          <span className="badge">
            <span className="dot" aria-hidden="true" />
            {t('מי אני', 'About me')}
          </span>
          <h2 id="founder-title" className="section-title mt-6">
            {h.before} <span className="mark">{h.mark}</span>
          </h2>
          <p className="mt-5 text-[1.05rem] font-bold text-[#007a8f]">
            {FOUNDER.name[lang]} · {FOUNDER.role[lang]}
          </p>
          <div className="mt-4 space-y-2">
            {FOUNDER.bio[lang].map((line) => (
              <p key={line} className="lead">
                {line}
              </p>
            ))}
          </div>
          <p className="mt-7 border-s-4 border-brand ps-4 text-[1.08rem] font-bold leading-snug text-ink">{FOUNDER.howIWork[lang]}</p>
        </div>

        <div className={`relative mx-auto w-[min(360px,82%)] ${hasVideo ? 'mb-6' : ''}`}>
          <div className="aspect-[4/5] overflow-hidden rounded-[var(--radius)] bg-ink shadow-lift">
            {FOUNDER.photo ? (
              <img
                src={FOUNDER.photo}
                alt={FOUNDER.photoAlt[lang]}
                width="800"
                height="1000"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
              />
            ) : (
              // TODO (founder): placeholder until FOUNDER.photo is set in src/content/founder.js
              <div role="img" aria-label={FOUNDER.photoAlt[lang]} className="grid h-full w-full place-items-center bg-[radial-gradient(120%_80%_at_50%_30%,#1b2a30,#0a0a0a_70%)]">
                <span className="grid h-28 w-28 place-items-center rounded-full bg-black ring-4 ring-brand">
                  <Sparkle className="h-12 w-12 fill-white text-white" strokeWidth={1} aria-hidden="true" />
                </span>
              </div>
            )}
          </div>
          {hasVideo && <IntroVideo t={t} lang={lang} />}
        </div>
      </div>
    </section>
  );
}
