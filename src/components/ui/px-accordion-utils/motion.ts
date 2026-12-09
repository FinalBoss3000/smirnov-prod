/** True when the visitor asked for less motion (system setting or the site's "stop motion" option). */
export function prefersReducedMotion() {
  if (typeof window === 'undefined') return true;
  return (
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.classList.contains('a11y-stop-motion')
  );
}
