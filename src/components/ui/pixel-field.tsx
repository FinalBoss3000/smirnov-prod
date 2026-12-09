// Hero background: a field of pixel plus signs (the FAQ accordion's sign) that fold into
// cyan minus signs around the pointer and under a slow wave. Decorative only.
// Still when motion is off; draws only while on screen and the tab is visible.

import * as React from "react";
import { cn } from "@/lib/utils";

const GAP = 30; // px between signs
const DOT = 2.4; // one pixel of a sign, in its 14-unit box
const STEP = 2.6;
const SCALE = 0.62; // a 14-unit sign drawn at ~9px
const RADIUS = 170; // pointer reach, px
const BASE: [number, number, number] = [212, 212, 206];
const ACCENT: [number, number, number] = [0, 217, 255];

export function PixelField({ animate = true, className }: { animate?: boolean; className?: string }) {
  const ref = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0, h = 0, cols = 0, rows = 0, ox = 0, oy = 0;
    let progress = new Float32Array(0);
    let raf = 0, last = 0, visible = true, onScreen = true;
    const pointer = { x: -9999, y: -9999 };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / GAP) + 1;
      rows = Math.ceil(h / GAP) + 1;
      ox = (w - (cols - 1) * GAP) / 2;
      oy = (h - (rows - 1) * GAP) / 2;
      progress = new Float32Array(cols * rows);
    };

    const draw = (t: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);
      const wave = t / 1000;
      let busy = false;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = ox + i * GAP, y = oy + j * GAP;
          let target = 0;
          if (animate) {
            const d = Math.hypot(x - pointer.x, y - pointer.y);
            if (d < RADIUS) target = Math.min(1, (1 - d / RADIUS) * 1.6);
            // a soft diagonal band drifting across the field
            const band = Math.sin((x * 0.6 + y) / 260 - wave * 0.55);
            if (band > 0.82) target = Math.max(target, (band - 0.82) / 0.18 * 0.9);
          }
          const k = j * cols + i;
          const p = animate ? progress[k] + (target - progress[k]) * Math.min(1, dt * 6) : 0;
          progress[k] = p;
          if (Math.abs(target - p) > 0.002) busy = true;

          const c = BASE.map((b, n) => Math.round(b + (ACCENT[n] - b) * p));
          ctx.fillStyle = `rgb(${c[0]},${c[1]},${c[2]})`;
          const s = DOT * SCALE, cx = x - s / 2, cy = y - s / 2;
          for (let q = -2; q <= 2; q++) ctx.fillRect(cx + q * STEP * SCALE, cy, s, s);
          const fold = 1 - p;
          for (let q = -2; q <= 2; q++) if (q) ctx.fillRect(cx, cy + q * STEP * SCALE * fold, s, s);
        }
      }
      return busy;
    };

    const loop = (t: number) => {
      raf = 0;
      const dt = last ? Math.min(0.1, (t - last) / 1000) : 0.016;
      last = t;
      draw(t, dt);
      if (animate && visible && onScreen) raf = requestAnimationFrame(loop);
      else last = 0;
    };
    const start = () => { if (!raf) raf = requestAnimationFrame(loop); };

    resize();
    start();

    const ro = new ResizeObserver(() => { resize(); start(); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen) start(); });
    io.observe(canvas);
    const onVis = () => { visible = !document.hidden; if (visible) start(); };
    document.addEventListener("visibilitychange", onVis);
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const onLeave = () => { pointer.x = pointer.y = -9999; };
    if (animate) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [animate]);

  return <canvas ref={ref} aria-hidden="true" className={cn("pointer-events-none block h-full w-full", className)} />;
}

export default PixelField;
