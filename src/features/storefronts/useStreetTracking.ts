import { useEffect } from 'react';
import { stores } from '../../data/catalog';
import { browsingActions } from '../../state/browsing/browsing';
import { headerHeight } from '../../utils/scroll';

export function useStreetTracking() {
  useEffect(() => {
    const sections = stores.map((store) => document.getElementById(store.id)).filter((node): node is HTMLElement => node !== null);
    const railLabels = Array.from(document.querySelectorAll<HTMLElement>('.designer-rail nav a, .avatar-self > .eyebrow, .your-avatar-walker'));
    let frame = 0;
    const update = () => {
      frame = 0;
      const readingLine = headerHeight() + Math.min(window.innerHeight * 0.25, 200);
      const bounds = sections.map(section => ({ section, rect: section.getBoundingClientRect() }));
      let active = sections[0];
      for (const { section, rect } of bounds) {
        if (rect.top <= readingLine) active = section;
        else break;
      }
      if (active) browsingActions.setActiveStore(active.id);
      // A chapter boundary may cross the fixed navigation. Each label contrasts
      // with the actual slice behind it, independently of active-store selection.
      const colors = railLabels.map(label => {
        const rect = label.getBoundingClientRect();
        const y = rect.top + rect.height / 2;
        const match = bounds.find(({ rect }) => rect.top <= y && rect.bottom > y);
        return match ? stores.find(store => store.id === match.section.id)!.foregroundColor : '#171717';
      });
      railLabels.forEach((label, index) => {
        if (label.style.getPropertyValue('--rail-foreground') !== colors[index]) label.style.setProperty('--rail-foreground', colors[index]);
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    // Compute geometry per frame, but notify React only when the active store changes.
    schedule();
    const observer = new ResizeObserver(schedule);
    sections.forEach(section => observer.observe(section));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('scrollend', browsingActions.saveStreetPosition);
    window.addEventListener('pagehide', browsingActions.saveStreetPosition);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('scrollend', browsingActions.saveStreetPosition);
      window.removeEventListener('pagehide', browsingActions.saveStreetPosition);
    };
  }, []);
}
