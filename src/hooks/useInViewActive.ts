import { useEffect, useState, type RefObject } from 'react';

/**
 * Garanteix el pressupost de rendiment WebGL 60fps:
 * pausa shaders i canvas automàticament quan surten del viewport.
 */
export function useInViewActive(ref: RefObject<Element | null>, rootMargin = '120px'): boolean {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return isVisible;
}
