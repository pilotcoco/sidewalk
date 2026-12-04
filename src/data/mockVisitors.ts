import { getStoreProducts, stores } from './catalog';
import { initialAvatar } from '../state/avatar/avatar';
import { wearItem } from '../state/avatar/outfit';
import type { AvatarState } from '../state/avatar/avatar';
import type { AvatarAppearance } from '../features/avatar/layers';

export interface MockVisitor {
  id: string;
  outfit: AvatarState;
  appearance: AvatarAppearance;
  direction: 'up' | 'down';
  duration: number;
  delay: number;
}
export interface PresenceSnapshot { storeId: string; source: 'simulated'; onlineCount: number; visitors: readonly MockVisitor[] }
const appearances: AvatarAppearance[] = [
  { body: '/assets/avatars/base/warm.png', hair: '/assets/avatars/hair/default.png' },
  { body: '/assets/avatars/base/light.png', hair: '/assets/avatars/hair/auburn.png' },
  { body: '/assets/avatars/base/body.png', hair: '/assets/avatars/hair/crop.png' },
];
const counts = [24, 18, 12, 9, 21, 14];
const brandSeeds: Record<string, number> = { roaringwild: 0, 'rarely-alike': 1, cdou: 2, 'square-circle': 3, 'medium-well': 4 };
// Stable, authored demo snapshots. No timers invent "live" totals or network calls.
export const mockPresenceSnapshots: Readonly<Record<string, PresenceSnapshot>> = Object.fromEntries(stores.map((store) => {
  const index = brandSeeds[store.slug] ?? 0;
  const products = getStoreProducts(store);
  const selections = [[0, 1, 4], [3, 2, 5], [6, 7, 5]];
  return [store.id, { storeId: store.id, source: 'simulated' as const, onlineCount: counts[index], visitors: selections.map((pieces, visitor) => ({
    id: `${store.id}-visitor-${visitor + 1}`,
    outfit: pieces.reduce((state, productIndex) => {
      const product = products[productIndex];
      const color = [...new Set(product.variants.filter(variant => variant.available).map(variant => variant.color))][(index + visitor) % 2];
      const variant = product.variants.find(variant => variant.color === color && variant.available) ?? product.variants.find(variant => variant.available)!;
      return variant ? wearItem(state, { productId: product.id, skuId: variant.skuId }) : state;
    }, initialAvatar()),
    appearance: appearances[(index + visitor) % appearances.length],
    direction: visitor === 1 ? 'up' as const : 'down' as const,
    duration: 11 + index + visitor * 3,
    delay: -(index * 2 + visitor * 5),
  })) }];
}));
