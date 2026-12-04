import type { CSSProperties, ReactNode } from 'react';
import { stores, storeById } from '../../data/catalog';
import { browsingStore } from '../../state/browsing/browsing';
import { useStore } from '../../state/store';

// Homepage chapters paint their own full-width backgrounds. Only an individual
// store page uses a viewport-wide surface; the category page remains neutral.
export function PageSurface({ children }: { children: ReactNode }) {
  const { activeStoreId, pageType } = useStore(browsingStore);
  const store = storeById[activeStoreId] ?? stores[0];
  const insideStore = pageType === 'store';
  const style = {
    '--street-background': insideStore ? store.backgroundColor : '#f4f0e8',
    '--street-foreground': insideStore ? store.foregroundColor : '#171717',
    '--street-pattern': insideStore && store.backgroundPattern ? `url("${store.backgroundPattern}")` : 'none',
    '--street-pattern-size': store.backgroundPatternSize ?? '350px auto',
    '--street-pattern-opacity': store.backgroundPatternOpacity ?? 1,
  } as CSSProperties;
  return <div className="app-surface" data-page={pageType} style={style}><div className="chapter-pattern" aria-hidden="true" />{children}</div>;
}
