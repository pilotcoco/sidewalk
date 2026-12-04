import type { Store } from '../../types/catalog';
import { FeaturedProducts } from './FeaturedProducts';
import { ChapterLabel, CampaignImage, StudioVisit, storeTheme } from './shared';

export function ExperimentalCollage({ store }: { store: Store }) {
  return <section id={store.id} className="storefront collage-store" data-store-id={store.id} data-layout="experimental-collage" style={storeTheme(store)} aria-labelledby={`${store.id}-title`}>
    <ChapterLabel store={store} />
    <CampaignImage store={store} />
    <FeaturedProducts store={store} />
    <StudioVisit store={store} compact />
  </section>;
}
