export function initScrollReveal(): void {
  if (typeof window === 'undefined') return;

  const targets = document.querySelectorAll<HTMLElement>('[data-reveal], .reveal-up');
  if (targets.length === 0) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const target = entry.target as HTMLElement;
        window.requestAnimationFrame(() => {
          target.classList.add('is-visible');
        });
        observer.unobserve(target);
      }
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -48px 0px',
    }
  );

  targets.forEach((el) => observer.observe(el));
}
