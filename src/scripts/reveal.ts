/**
 * Marks `.reveal` elements with `is-in` once they scroll into view. Only the
 * few drawn elements use it (swoop, divider, phone fan); each one's
 * animation lives in its own component. Text never waits for a scroll.
 */
export function initReveal(): void {
  const elements = document.querySelectorAll<HTMLElement>('.reveal');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  elements.forEach((el) => observer.observe(el));
}
