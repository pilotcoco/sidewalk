import type { CSSProperties } from 'react';
import type { Store } from '../../types/catalog';
import { avatarLayers } from '../../features/avatar/layers';
import { mockPresenceProvider } from '../../features/presence/provider';
import { PixelAvatar } from './PixelAvatar';

export function StorePresence({ store }: { store: Store }) {
  const presence = mockPresenceProvider.forStore(store.id);
  if (!presence) return null;
  return <div className="store-presence-block" data-presence-block={store.id}>
    <div className="store-presence-inner" style={{ color: store.foregroundColor }}>
      <section className="mock-presence" aria-label={`Simulated visitors at ${store.name}`} data-presence-store={store.id} data-source={presence.source}>
        <div className="visitor-stage" aria-hidden="true">{presence.visitors.map((visitor, index) => <div key={visitor.id} className={`mock-visitor visitor-${index + 1}`} data-visitor={visitor.id} data-direction={visitor.direction} style={{ '--visitor-duration': `${visitor.duration}s`, '--visitor-delay': `${visitor.delay}s` } as CSSProperties}><PixelAvatar layers={avatarLayers(visitor.outfit, visitor.appearance)} label="" decorative /></div>)}</div>
        <div className="presence-caption"><p className="presence-count">{presence.onlineCount} here now</p></div>
      </section>
    </div>
  </div>;
}
