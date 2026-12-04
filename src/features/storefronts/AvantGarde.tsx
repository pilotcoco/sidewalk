import type { Store } from '../../types/catalog';
import { FeaturedProducts } from './FeaturedProducts';
import { ChapterLabel, CampaignImage, StudioVisit, storeTheme } from './shared';

export function AvantGarde({ store }: { store: Store }) {
  return <section id={store.id} className="storefront avant-store" data-store-id={store.id} data-layout="architectural-grid" style={storeTheme(store)} aria-labelledby={`${store.id}-title`}>
    <ChapterLabel store={store} />
    <CampaignImage store={store} />
    <div className="collection-heading"><h3>{store.editorial.collectionTitle}</h3><span>{store.featuredProductIds.length} considered pieces</span></div>
    <FeaturedProducts store={store} />
    <StudioVisit store={store} compact />
  </section>;
}
