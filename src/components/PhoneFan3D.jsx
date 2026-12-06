import { useEffect, useRef, useState } from 'react';
import { WORKS } from '@/content/works';
import { useSite } from '@/lib/site-state';

// Screens for the five phones: the middle one shows the holographic logo,
// the others show a work's poster when works.js gives one.
const SCREENS = [
  { poster: WORKS[0]?.poster },
  { poster: WORKS[1]?.poster },
  { logo: true },
  { poster: WORKS[2]?.poster },
  { poster: WORKS[3]?.poster },
];

function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    const gl = window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'));
    gl?.getExtension('WEBGL_lose_context')?.loseContext(); // free the test context at once
    return !!gl;
  } catch {
    return false;
  }
}

/** The hero's 3D phones. Shows a still picture until (or instead of) the live scene. */
export default function PhoneFan3D({ className = '' }) {
  const { motionAllowed } = useSite();
  const host = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!host.current || !webglAvailable()) return;
    let dispose;
    let cancelled = false;
    setReady(false);
    import('@/lib/phone-scene.js')
      .then(({ mountPhoneScene }) =>
        mountPhoneScene(host.current, { screens: SCREENS, motionAllowed, onReady: () => !cancelled && setReady(true) })
      )
      .then((d) => {
        if (cancelled) d?.();
        else dispose = d;
      })
      .catch((err) => console.warn('3D phones unavailable, showing the still picture', err));
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [motionAllowed]);

  return (
    <div ref={host} aria-hidden="true" className={`relative ${className}`}>
      <img
        src="/brand/phones-still.webp"
        alt=""
        width="1425"
        height="330"
        decoding="async"
        className={`pointer-events-none absolute inset-x-0 top-0 mx-auto w-full max-w-[1440px] object-contain object-top transition-opacity duration-500 ${
          ready ? 'opacity-0' : 'opacity-100'
        }`}
      />
    </div>
  );
}
