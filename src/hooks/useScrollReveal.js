import { useEffect } from 'react';

const useScrollReveal = (path) => {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal, .reveal-left, .reveal-scale'));
    if (!elements.length) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isPrerender = typeof navigator !== 'undefined' && navigator.webdriver;

    if (prefersReduced || isPrerender || typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('visible'));
      return;
    }

    const revealIfInOrAboveView = () => {
      const vh = window.innerHeight || 900;
      elements.forEach((el) => {
        if (el.classList.contains('visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh * 1.05) {
          el.classList.add('visible');
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 120px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    revealIfInOrAboveView();

    // Safety fallback so hash-jumps or fast scrolls never leave anything hidden
    window.addEventListener('scroll', revealIfInOrAboveView, { passive: true });
    const safetyTimer = setTimeout(revealIfInOrAboveView, 350);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealIfInOrAboveView);
      clearTimeout(safetyTimer);
    };
  }, [path]);
};

export default useScrollReveal;
