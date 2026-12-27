/** Fades `.reveal` elements in once they scroll into view. CSS lives in global.css. */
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
  elements.forEach((el, index) => {
    el.style.setProperty('--i', String(index % 6));
    observer.observe(el);
  });
}
