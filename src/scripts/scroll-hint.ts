/**
 * Marks sideways-scrolling regions (`[data-scroll-x]`) with `data-more` while
 * content is hidden to the right, so CSS can fade that edge out.
 */
export function initScrollHints(): void {
  document.querySelectorAll<HTMLElement>('[data-scroll-x]').forEach((region) => {
    const update = () => {
      const hidden = region.scrollWidth - region.clientWidth - region.scrollLeft;
      region.toggleAttribute('data-more', hidden > 1);
    };
    region.addEventListener('scroll', update, { passive: true });
    new ResizeObserver(update).observe(region);
  });
}
