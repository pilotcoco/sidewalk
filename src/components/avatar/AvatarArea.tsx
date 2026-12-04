import { useEffect, useRef, useState } from 'react';
import { stores, storeById } from '../../data/catalog';
import { browsingStore } from '../../state/browsing/browsing';
import { avatarActions, avatarStore } from '../../state/avatar/avatar';
import { commerceActions } from '../../state/commerce/commerce';
import { tryOnActions } from '../../state/avatar/tryOn';
import { HeartIcon } from '../layout/HeartIcon';
import { useStore } from '../../state/store';
import { avatarLayers, outfitDescription } from '../../features/avatar/layers';
import { useScrollWalk } from '../../features/avatar/useScrollWalk';
import { usePresenceLayout } from '../../features/presence/usePresenceLayout';
import { StorePresence } from './StorePresence';
import { useTryOnTip } from '../../features/avatar/useTryOnTip';
import { PixelAvatar } from './PixelAvatar';

export function AvatarArea({ street = false, showPresence = true }: { street?: boolean; showPresence?: boolean }) {
  const { activeStoreId } = useStore(browsingStore);
  const outfit = useStore(avatarStore);
  const rail = useRef<HTMLElement>(null);
  usePresenceLayout(rail, street, street ? 'street' : activeStoreId);
  const walker = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [changed, setChanged] = useState(false);
  const [heartBurst, setHeartBurst] = useState(0);
  const [outfitMessage, setOutfitMessage] = useState('');
  useScrollWalk(walker);
  const tip = useTryOnTip(street, walker);
  useEffect(() => {
    const showFeedback = (message: string) => {
      setChanged(true);
      setOutfitMessage(message);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => { setChanged(false); setHeartBurst(0); }, 1800);
    };
    const unsubscribe = commerceActions.subscribeToAdds(() => showFeedback('Added to your outfit'));
    const unsubscribeTryOn = tryOnActions.subscribe(() => {
      showFeedback('Trying it on');
      setHeartBurst(value => value + 1);
    });
    return () => { unsubscribe(); unsubscribeTryOn(); clearTimeout(timer.current); };
  }, [commerceActions, tryOnActions]);
  const layers = avatarLayers(outfit);
  const resetOutfit = () => {
    avatarActions.reset();
    clearTimeout(timer.current);
    setChanged(false);
    setHeartBurst(0);
    setOutfitMessage('');
  };
  const presenceStores = !showPresence ? [] : street ? stores : [storeById[activeStoreId]].filter(Boolean);
  return <aside ref={rail} className="avatar-rail" aria-label="Your avatar area" data-presence={showPresence ? 'stores' : 'none'} data-testid="avatar-rail">
    <div className="avatar-self-track"><div className="avatar-self">
      <p className="eyebrow">sidewalk try on</p>
      <div className="your-avatar-stage"><div className="your-avatar-walker" ref={walker} data-motion="idle" data-direction="down" data-changed={changed}>
        {tip.visible && <aside id="try-on-tip" className="try-on-tip" data-fading={tip.fading || undefined} inert={tip.fading} aria-hidden={tip.fading || undefined} aria-label="Try-on tip"><p role="status">Tap a heart to save a piece and try it on.</p><button type="button" aria-label="Dismiss try-on tip" onClick={tip.dismiss}><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg></button></aside>}
        <button type="button" className="avatar-reset" aria-label="Reset avatar outfit" onClick={resetOutfit}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 5v6h-6" /><path d="M19.5 11a7.5 7.5 0 1 0-1.6 6" /></svg>
        </button>
        <PixelAvatar layers={layers} label={`Your avatar wearing ${outfitDescription(layers)}`} canLookLeft />
        {heartBurst > 0 && <span key={heartBurst} className="avatar-try-on-heart" aria-hidden="true" onAnimationEnd={() => setHeartBurst(0)}><HeartIcon filled /></span>}
        <p className="avatar-you">You</p>
        <p className="outfit-feedback" role="status" aria-live="polite">{changed ? outfitMessage : ''}</p>
      </div></div>
    </div></div>
    <div className="store-presence-track">{presenceStores.map(store => <StorePresence key={store.id} store={store} />)}</div>
  </aside>;
}
