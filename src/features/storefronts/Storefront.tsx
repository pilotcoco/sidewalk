import type { Store } from '../../types/catalog';
import { AvantGarde } from './AvantGarde';
import { PlayfulPatterns } from './PlayfulPatterns';
import { ContemporaryOriental } from './ContemporaryOriental';
import { QuietGallery } from './QuietGallery';
import { ExperimentalCollage } from './ExperimentalCollage';
import { RomanticAtelier } from './RomanticAtelier';

export function Storefront({ store }: { store: Store }) {
  switch (store.layoutType) {
    case 'architectural-grid': return <AvantGarde store={store} />;
    case 'pattern-stagger': return <PlayfulPatterns store={store} />;
    case 'scrolling-scroll': return <ContemporaryOriental store={store} />;
    case 'gallery-editorial': return <QuietGallery store={store} />;
    case 'experimental-collage': return <ExperimentalCollage store={store} />;
    case 'atelier-notebook': return <RomanticAtelier store={store} />;
    default: throw new Error(`Unknown storefront layout: ${store.layoutType}`);
  }
}
