import { useEffect, useState, type RefObject } from 'react';

/** true, keď sa prvok prvýkrát objaví na obrazovke (potom už ostane true). */
export function useInView(ref: RefObject<Element | null>, rootMargin = '0px 0px -20% 0px') {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    if (!('IntersectionObserver' in window)) { setInView(true); return; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); io.disconnect(); }
    }, { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin, inView]);
  return inView;
}
