import { useEffect, useRef, useState } from 'react';
import { Play, X } from 'lucide-react';
import { parseVideo } from '@/lib/video';
import { useSite } from '@/lib/site-state';
import { Star } from './brand';

/**
 * A 9:16 video frame.
 * - Video files play natively (no third party involved).
 * - Embeds (Instagram, TikTok, YouTube…) load only after a tap; if the visitor has not
 *   allowed external media, the tile asks first (privacy: those services may set cookies).
 */
export default function VideoTile({ item, label, index, onPlay, onStop, placeholder = false }) {
  const video = parseVideo(item?.url);
  const { mediaAllowed, saveConsent, openLegal, t } = useSite();
  const [state, setState] = useState('idle'); // idle | ask | playing
  const videoRef = useRef(null);

  // Tell the parent (the carousel) when this tile starts or stops occupying the viewer
  const engaged = state !== 'idle';
  const wasEngaged = useRef(false);
  useEffect(() => {
    if (engaged === wasEngaged.current) return;
    wasEngaged.current = engaged;
    engaged ? onPlay?.() : onStop?.();
  }, [engaged]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => { if (wasEngaged.current) onStop?.(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (state === 'playing' && video?.kind === 'file') videoRef.current?.play().catch(() => {});
  }, [state, video?.kind]);

  const start = () => {
    if (!video) return;
    if (video.kind === 'embed' && !mediaAllowed) setState('ask');
    else setState('playing');
  };

  const num = String(index + 1).padStart(2, '0');

  return (
    <div className="on-dark group relative aspect-[9/16] w-full overflow-hidden rounded-[24px] bg-ink shadow-card transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lift">
      {/* ── Playing ── */}
      {state === 'playing' && video?.kind === 'embed' && (
        <iframe
          src={video.embedUrl}
          title={`${label} (${video.providerName})`}
          className="absolute inset-0 h-full w-full bg-black"
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture; clipboard-write"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      )}

      {video?.kind === 'file' && (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={state === 'playing' ? video.src : `${video.src}#t=0.1`}
          poster={item.poster}
          preload="metadata"
          playsInline
          controls={state === 'playing'}
          aria-label={label}
          onEnded={() => setState('idle')}
        />
      )}

      {/* ── Cover (before play) ── */}
      {state !== 'playing' && (
        <>
          {item?.poster && video?.kind !== 'file' && (
            <img
              src={item.poster}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          )}
          {!item?.poster && video?.kind !== 'file' && (
            <Cover num={num} provider={video?.providerName} placeholder={placeholder && t('כאן תופיע המלצה', 'A testimonial will appear here')} />
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

          {state === 'idle' && (
            <button
              type="button"
              onClick={start}
              disabled={!video}
              className="absolute inset-0 flex items-center justify-center rounded-[24px] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-brand disabled:cursor-default"
              aria-label={placeholder ? label : t(`הפעלת הסרטון: ${label}`, `Play video: ${label}`)}
            >
              {video && (
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-black shadow-[0_10px_40px_-8px_rgba(0,217,255,0.7)] transition-transform duration-300 ease-out group-hover:scale-110">
                  <Play className="h-6 w-6 translate-x-[-1px] fill-current" aria-hidden="true" />
                </span>
              )}
            </button>
          )}

          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4">
            <p className="font-display text-base font-bold leading-snug text-white">{label}</p>
          </div>
        </>
      )}

      {/* ── Ask before loading a third-party player ── */}
      {state === 'ask' && (
        <div
          role="group"
          aria-label={t('אישור טעינת תוכן חיצוני', 'Permission to load external content')}
          className="absolute inset-0 z-10 flex flex-col justify-center gap-3 bg-black/90 p-5 text-center"
        >
          <p className="text-[0.95rem] leading-relaxed text-white">
            {t(
              `הסרטון מתארח ב-${video.providerName}. הצגתו תטען תוכן מהשירות, שעשוי לשמור עוגיות.`,
              `This video is hosted on ${video.providerName}. Showing it loads content from that service, which may set cookies.`
            )}{' '}
            <button type="button" className="underline underline-offset-4" onClick={() => openLegal('cookies')}>
              {t('מדיניות העוגיות', 'Cookie policy')}
            </button>
          </p>
          <button type="button" className="btn btn-primary min-h-[44px] w-full px-4 text-[0.95rem]" onClick={() => setState('playing')}>
            {t('הצגת הסרטון', 'Show video')}
          </button>
          <button
            type="button"
            className="btn btn-ghost min-h-[44px] w-full px-4 text-[0.95rem]"
            onClick={() => {
              saveConsent(true);
              setState('playing');
            }}
          >
            {t('אישור לכל הסרטונים', 'Allow all videos')}
          </button>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center text-[0.95rem] text-white/80 underline underline-offset-4 hover:text-white"
          >
            {t(`צפייה ישירות ב-${video.providerName}`, `Watch on ${video.providerName}`)}
            <span className="sr-only">{t(' (נפתח בחלון חדש)', ' (opens in a new window)')}</span>
          </a>
        </div>
      )}

      {/* Close / back to cover */}
      {(state === 'playing' || state === 'ask') && (
        <button
          type="button"
          onClick={() => setState('idle')}
          className="absolute end-3 top-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/70 text-white backdrop-blur transition-colors hover:bg-black"
          aria-label={t(`סגירת הסרטון: ${label}`, `Close video: ${label}`)}
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

function Cover({ num, provider, placeholder }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(120%_70%_at_50%_0%,#13232a_0%,#0b0b0c_55%,#000_100%)] transition-transform duration-500 ease-out group-hover:scale-[1.03]">
      <Star line className="absolute left-1/2 top-[27%] w-[190%] max-w-none -translate-x-1/2 -translate-y-1/2" />
      <span className="absolute start-4 top-4 font-display text-sm font-bold tracking-wider text-white/85">{num}</span>
      {provider && (
        <span className="absolute end-4 top-4 rounded-full border border-white/20 px-2.5 py-1 text-xs font-semibold text-white/80">
          {provider}
        </span>
      )}
      {placeholder && (
        <span className="absolute inset-x-4 top-[52%] text-center text-sm text-white/60">{placeholder}</span>
      )}
    </div>
  );
}
