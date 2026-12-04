import { useLayoutEffect } from 'react';
import type { RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
export function useStoreMotion(rootRef: RefObject<HTMLElement | null>, kind: 'patterns' | 'gallery') {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      if (kind === 'patterns') {
        const field = root.closest('.app-surface')?.querySelector('.chapter-pattern');
        if (field) gsap.fromTo(field, { y: -70 }, { y: 70, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } });
        gsap.fromTo(root.querySelector('.pattern-campaign img'), { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'center top', scrub: true } });
      }
      if (kind === 'gallery') {
        gsap.fromTo(root.querySelector('.gallery-photograph img'), { scale: 1.06 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } });
      }
    }, root);
    return () => media.revert();
  }, [rootRef, kind]);
}
