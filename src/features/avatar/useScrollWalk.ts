import { useEffect } from 'react';
import type { RefObject } from 'react';
import { limitWalkAtFooter, scrollDirection, walkOffsetForProgress, WALK_IDLE_DELAY } from './motion';
import { headerHeight } from '../../utils/scroll';

// Scroll updates only this companion's DOM; the catalog never re-renders per frame.
export function useScrollWalk(ref: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const node = ref.current;
    const stage = node?.parentElement;
    if (!node || !stage) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let previous = window.scrollY;
    let frame = 0;
    let needsMeasure = true;
    let metrics = { start: 0, end: 0, travel: 0, footerTop: Infinity, footerFeet: Infinity };
    const isHero = node.classList.contains('hero-companion');
    let timer: ReturnType<typeof setTimeout> | undefined;
    const idle = () => { node.dataset.motion = 'idle'; clearTimeout(timer); };
    const update = () => {
      frame = 0;
      const current = window.scrollY;
      if (needsMeasure) {
        needsMeasure = false;
        const street = document.querySelector('.street-layout');
        const top = Number.parseFloat(getComputedStyle(node).top) || 0;
        const end = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const travel = Math.max(0, stage.clientHeight - top - node.offsetHeight);
        const footer = isHero ? null : street?.querySelector<HTMLElement>('.street-footer');
        const crowd = footer?.querySelector<HTMLElement>('.footer-crowd');
        const figures = crowd ? Array.from(crowd.querySelectorAll<HTMLElement>('.footer-visitor > .pixel-avatar')) : [];
        // offsetTop ignores each visitor's small animated translation.
        const footerFeet = crowd && figures.length ? crowd.getBoundingClientRect().top + current + Math.max(...figures.map(figure => figure.parentElement!.offsetTop + figure.offsetTop + figure.offsetHeight)) : Infinity;
        metrics = {
          start: street ? street.getBoundingClientRect().top + current - headerHeight() : 0,
          end, travel, footerTop: footer ? footer.getBoundingClientRect().top + current : Infinity, footerFeet,
        };
      }
      const direction = scrollDirection(previous, current);
      if (direction && !preference.matches && !document.hidden) {
        node.dataset.direction = direction;
        node.dataset.motion = 'walking';
        clearTimeout(timer);
        timer = setTimeout(idle, WALK_IDLE_DELAY);
      }
      if (current <= 0) node.dataset.direction = 'down';
      const proposed = preference.matches ? 0 : walkOffsetForProgress(current, metrics.start, metrics.end, metrics.travel);
      const stageTop = stage.getBoundingClientRect().top;
      const figureHeight = node.querySelector<HTMLElement>('.pixel-avatar')?.offsetHeight ?? node.offsetHeight;
      const offset = limitWalkAtFooter(proposed, stageTop + node.offsetTop + figureHeight + 3, metrics.footerFeet - current);
      // The companion keeps its own sidewalk position. Only the head turns;
      // the footer crowd never owns or changes the user's outfit or location.
      const eyeLine = stageTop + node.offsetTop + offset + 20;
      node.dataset.gaze = metrics.footerTop - current <= eyeLine ? 'left' : 'forward';
      node.style.setProperty('--walk-offset', `${offset}px`);
      previous = current;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const measure = () => { needsMeasure = true; schedule(); };
    const onPreference = () => { idle(); measure(); };
    const onVisibility = () => { if (document.hidden) idle(); previous = window.scrollY; measure(); };
    update();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(node);
    const main = node.closest('main');
    if (main) observer.observe(main);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    preference.addEventListener('change', onPreference);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
      preference.removeEventListener('change', onPreference);
      document.removeEventListener('visibilitychange', onVisibility);
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [ref]);
}
