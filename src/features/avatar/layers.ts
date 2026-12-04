import { findVariant, productById } from '../../data/catalog';
import { avatarAssets } from '../../data/avatar';
import type { AvatarState, WornItem } from '../../state/avatar/avatar';

export interface AvatarLayer { slot: string; src: string; label: string; productId?: string; skuId?: string }
export interface AvatarAppearance { body: string; hair: string }
export const defaultAppearance: AvatarAppearance = { body: avatarAssets.body, hair: avatarAssets.hair };
export const animationAtlas = (src: string) => src.replace('/avatars/', '/avatars/animations/');

export function avatarLayers(state: Pick<AvatarState, 'outfit'>, appearance = defaultAppearance): AvatarLayer[] {
  const layers: AvatarLayer[] = [{ slot: 'body', src: appearance.body, label: 'Base' }];
  const garment = (slot: string, item: WornItem | null, fallback?: string, label?: string) => {
    const variant = item && findVariant(item.productId, item.skuId);
    if (item && variant) layers.push({ slot, src: variant.avatarSprite, label: `${variant.color} ${productById[item.productId].name}`, ...item });
    else if (fallback) layers.push({ slot, src: fallback, label: label! });
  };
  if (state.outfit.dress) garment('dress', state.outfit.dress);
  else {
    garment('bottom', state.outfit.bottom, avatarAssets.bottom, 'Charcoal shorts');
    garment('top', state.outfit.top, avatarAssets.top, 'White T-shirt');
  }
  garment('outerwear', state.outfit.outerwear);
  garment('shoes', state.outfit.shoes, avatarAssets.shoes, 'Basic sneakers');
  layers.push({ slot: 'hair', src: appearance.hair, label: 'Hair' });
  garment('headwear', state.outfit.headwear);
  return layers;
}
export function outfitDescription(layers: readonly AvatarLayer[]) {
  return layers.filter(layer => layer.slot !== 'body' && layer.slot !== 'hair').map(layer => layer.label).join(', ');
}
