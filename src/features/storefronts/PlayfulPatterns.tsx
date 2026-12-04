import type { Store } from '../../types/catalog';
import { FeaturedProducts } from './FeaturedProducts';
import { ChapterLabel, CampaignImage, DesignerNote, StudioVisit, storeTheme } from './shared';

export function PlayfulPatterns({ store }: { store: Store }) {
  return <section id={store.id} className="storefront pattern-store" data-store-id={store.id} data-layout="pattern-stagger" style={storeTheme(store)} aria-labelledby={`${store.id}-title`}>
    <ChapterLabel store={store} />
    <CampaignImage store={store} />
    <div className="pattern-note"><DesignerNote store={store} /></div>
    <FeaturedProducts store={store} />
    <StudioVisit store={store} />
  </section>;
}
