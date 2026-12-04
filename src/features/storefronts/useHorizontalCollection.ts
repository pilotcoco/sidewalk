import { useCallback, useLayoutEffect, useRef } from 'react';
import type { RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { headerHeight, motionPreference } from '../../utils/scroll';
import { nextCollectionIndex } from './carousel';

gsap.registerPlugin(ScrollTrigger);
export function useHorizontalCollection(rootRef: RefObject<HTMLDivElement | null>, count: number) {
  const move = useRef<(direction: -1 | 1) => void>(() => {});
  const reveal = useRef<(card: HTMLElement) => void>(() => {});
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const viewport = root.querySelector<HTMLElement>('.oriental-viewport')!;
    const track = root.querySelector<HTMLElement>('.oriental-track')!;
    const progress = root.querySelector<HTMLElement>('[role="progressbar"]')!;
    const fill = root.querySelector<HTMLElement>('.collection-progress-fill')!;
    const counter = root.querySelector<HTMLElement>('.collection-counter')!;
    let distance = 0;
    const measure = () => {
      distance = Math.max(0, track.scrollWidth - viewport.clientWidth);
      root.style.setProperty('--collection-travel', `${distance}px`);
    };
    const renderProgress = (value: number) => {
      const clamped = Math.max(0, Math.min(1, value));
      progress.setAttribute('aria-valuenow', `${Math.round(clamped * 100)}`);
      fill.style.transform = `scaleX(${clamped})`;
      counter.textContent = `${String(Math.round(clamped * (count - 1)) + 1).padStart(2, '0')} / ${String(count).padStart(2, '0')}`;
    };
    const media = gsap.matchMedia();
    media.add({ reduced: '(prefers-reduced-motion: reduce)', animated: '(prefers-reduced-motion: no-preference)' }, (context) => {
      measure();
      reveal.current = () => {};
      if (context.conditions?.reduced) {
        const update = () => renderProgress(distance ? viewport.scrollLeft / distance : 0);
        move.current = (direction) => viewport.scrollBy({ left: direction * (track.children[0].getBoundingClientRect().width + 32), behavior: 'instant' });
        viewport.addEventListener('scroll', update, { passive: true });
        const observer = new ResizeObserver(() => { measure(); update(); });
        observer.observe(viewport);
        update();
        return () => { observer.disconnect(); viewport.removeEventListener('scroll', update); };
      }
      const tween = gsap.to(track, { x: () => -distance, ease: 'none', scrollTrigger: {
        id: 'between-reeds-collection', trigger: root, start: () => `top ${headerHeight() + 20}`,
        end: () => `+=${Math.max(1, distance)}`, scrub: true, invalidateOnRefresh: true,
        onRefreshInit: measure, onUpdate: (self) => renderProgress(self.progress), onRefresh: (self) => renderProgress(self.progress),
      } });
      const trigger = tween.scrollTrigger!;
      move.current = (direction) => {
        const index = nextCollectionIndex(trigger.progress, direction, count);
        window.scrollTo({ top: trigger.start + (trigger.end - trigger.start) * index / Math.max(1, count - 1), behavior: motionPreference() });
      };
      reveal.current = (card) => {
        const bounds = card.getBoundingClientRect();
        const visible = viewport.getBoundingClientRect();
        if (bounds.left >= visible.left - .5 && bounds.right <= visible.right + .5) return;
        const offset = bounds.left - track.getBoundingClientRect().left;
        const travel = Math.max(0, Math.min(distance, bounds.left < visible.left ? offset : offset + bounds.width - viewport.clientWidth));
        // Keep keyboard focus fully visible without an extra native horizontal
        // scroll offset competing with the vertical scroll-driven transform.
        window.scrollTo({ top: trigger.start + travel, behavior: 'instant' });
        tween.progress(distance ? travel / distance : 0);
        renderProgress(distance ? travel / distance : 0);
      };
      return () => { trigger.kill(); tween.kill(); };
    }, root);
    return () => { media.revert(); root.style.removeProperty('--collection-travel'); move.current = () => {}; reveal.current = () => {}; };
  }, [rootRef, count]);
  return {
    move: useCallback((direction: -1 | 1) => move.current(direction), []),
    revealFocusedCard: useCallback((card: HTMLElement) => reveal.current(card), []),
  };
}
