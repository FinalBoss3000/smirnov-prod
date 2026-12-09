import * as React from 'react';
import { parseColor, type Rgb } from './math';

export interface PixelPalette {
  foreground: Rgb;
  accent: Rgb;
}

export interface PixelFrame {
  context: CanvasRenderingContext2D;
  palette: PixelPalette;
  /** Seconds since the last frame (0 on the first). */
  delta: number;
  clear: () => void;
}

/**
 * A small canvas drawn in a 14x14 unit space, scaled to its CSS size and the screen's pixel ratio.
 * `draw` returns true while it wants another frame. Colours come from the canvas's own CSS:
 * `color` is the foreground, `--px-accent` the accent.
 */
export function usePixelCanvas(draw: (frame: PixelFrame) => boolean, units = 14) {
  const ref = React.useRef<HTMLCanvasElement | null>(null);
  const drawRef = React.useRef(draw);
  drawRef.current = draw;
  const raf = React.useRef(0);
  const last = React.useRef(0);

  const frame = React.useCallback(
    (time: number) => {
      raf.current = 0;
      const canvas = ref.current;
      const context = canvas?.getContext('2d');
      if (!canvas || !context) return;
      const css = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const w = Math.max(1, Math.round(css.width * dpr));
      const h = Math.max(1, Math.round(css.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      context.setTransform(w / units, 0, 0, h / units, 0, 0);
      const style = getComputedStyle(canvas);
      const palette = {
        foreground: parseColor(style.color, [10, 10, 10, 1]),
        accent: parseColor(style.getPropertyValue('--px-accent'), [0, 217, 255, 1]),
      };
      const delta = last.current ? Math.min(0.1, (time - last.current) / 1000) : 0;
      last.current = time;
      const more = drawRef.current({
        context,
        palette,
        delta,
        clear: () => context.clearRect(0, 0, units, units),
      });
      if (more) raf.current = requestAnimationFrame(frame);
      else last.current = 0;
    },
    [units],
  );

  const redraw = React.useCallback(() => {
    if (!raf.current) raf.current = requestAnimationFrame(frame);
  }, [frame]);

  React.useEffect(() => {
    redraw();
    return () => cancelAnimationFrame(raf.current);
  }, [redraw]);

  return { ref, redraw };
}
