import type { AvatarLayer } from '../../features/avatar/layers';
import { animationAtlas } from '../../features/avatar/layers';

export function PixelAvatar({ layers, label, decorative = false, canLookLeft = false }: { layers: readonly AvatarLayer[]; label: string; decorative?: boolean; canLookLeft?: boolean }) {
  return <div className="pixel-avatar" role={decorative ? undefined : 'img'} aria-label={decorative ? undefined : label} aria-hidden={decorative || undefined}>
    {layers.map(layer => <span key={layer.slot} className="pixel-layer" data-slot={layer.slot} data-product-id={layer.productId} data-sku-id={layer.skuId} data-sprite={layer.src} style={{ backgroundImage: `url("${animationAtlas(layer.src)}")` }} />)}
    {canLookLeft && <svg className="pixel-profile-head" viewBox="0 0 32 64" aria-hidden="true" shapeRendering="crispEdges">
      <path fill="#302B29" d="M12 6h8v2h1v9h-3v-6h-6z" />
      <path fill="#C49376" d="M12 10h7v6h-3v3h-2v-3h-3v-3h-1v-1h2z" />
      <path fill="#302B29" d="M12 8h8v3h-5v-1h-3z" />
      <path fill="#382F2D" d="M12 11h1v1h-1z" />
      <path fill="#AB7A5D" d="M11 14h2v1h-2zM17 11h1v3h-1z" />
    </svg>}
  </div>;
}
