import { stores } from '../../data/catalog';
import { browsingStore } from '../../state/browsing/browsing';
import { useStore } from '../../state/store';
import { goToStore } from '../../utils/scroll';
import { useLayoutEffect, useRef } from 'react';

export function DesignerNavigation() {
  const { activeStoreId } = useStore(browsingStore);
  const inner = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const node = inner.current;
    if (!node) return;
    const links = Array.from(node.querySelectorAll('a'));
    const fit = () => {
      const widths = links.map(link => {
        const range = document.createRange();
        range.selectNodeContents(link);
        return range.getBoundingClientRect().width / Number.parseFloat(getComputedStyle(link).fontSize);
      });
      const available = Math.max(0, (links[0]?.getBoundingClientRect().width ?? 0) - 1);
      const size = Math.floor(Math.min(11, available / Math.max(...widths)) * 10) / 10;
      if (size > 0) node.style.setProperty('--designer-font-size', `${size}px`);
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <aside className="designer-rail" data-testid="designer-rail">
    <div className="rail-inner" ref={inner}>
      <nav aria-label="Designers">{stores.map((store) => <a key={store.id} href={`#${store.id}`}
        data-designer-id={store.id}
        aria-current={activeStoreId === store.id ? 'location' : undefined}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault(); goToStore(store.id);
        }}>{store.name}</a>)}</nav>
    </div>
  </aside>;
}
