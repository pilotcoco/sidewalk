import { useLayoutEffect } from 'react';
import type { RefObject } from 'react';

// Match right-hand visitor blocks to the existing store sections, keeping the
// accepted central layouts intact. Visitors stick only inside their own block.
export function usePresenceLayout(ref: RefObject<HTMLElement | null>, street: boolean, storeKey: string) {
  useLayoutEffect(() => {
    const rail = ref.current;
    if (!rail) return;
    const blocks = Array.from(rail.querySelectorAll<HTMLElement>('[data-presence-block]'));
    const panels = blocks.map(block => block.querySelector<HTMLElement>('.store-presence-inner')!);
    const sections = blocks.map(block => street ? document.getElementById(block.dataset.presenceBlock!) : document.querySelector<HTMLElement>('.store-page-content'));
    let frame = 0;
    let needsMeasure = true;
    const update = () => {
      frame = 0;
      if (needsMeasure) {
        needsMeasure = false;
        const heights = sections.map(section => section?.getBoundingClientRect().height ?? 0);
        blocks.forEach((block, index) => { block.style.height = `${heights[index]}px`; });
      }
      // Keep each departing group below the top label. Its lane is separate
      // from the user's moving figure on the right.
      const clips = panels.map(panel => Math.max(0, (Number.parseFloat(getComputedStyle(panel).top) || 0) - panel.getBoundingClientRect().top));
      panels.forEach((panel, index) => { panel.style.clipPath = `inset(${clips[index]}px 0px 0px)`; });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const measure = () => { needsMeasure = true; schedule(); };
    update();
    const observer = new ResizeObserver(measure);
    sections.forEach(section => { if (section) observer.observe(section); });
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
    };
  }, [ref, street, storeKey]);
}
