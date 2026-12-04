import { useLayoutEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { stores } from '../data/catalog';
import { brandStory } from '../data/brand';
import { browsingActions, browsingStore, streetBookmark } from '../state/browsing/browsing';
import { DesignerNavigation } from '../components/navigation/DesignerNavigation';
import { AvatarArea } from '../components/avatar/AvatarArea';
import { FooterCrowd } from '../components/avatar/FooterCrowd';
import { Hero } from '../features/hero/Hero';
import { Storefront } from '../features/storefronts/Storefront';
import { useStreetTracking } from '../features/storefronts/useStreetTracking';

export function HomePage() {
  const location = useLocation();
  const navigationType = useNavigationType();
  useLayoutEffect(() => {
    browsingStore.update((state) => ({ ...state, pageType: 'home', expandedProductId: null }));
    // A prior Logo visit can leave resetStreet on a history entry. Browser Back
    // must still restore the latest bookmark when returning to that entry.
    const restore = navigationType === 'POP' || Boolean(location.state?.restoreStreet);
    const bookmark = streetBookmark.getSnapshot();
    browsingActions.setActiveStore(restore ? bookmark.activeStoreId : stores[0].id);
    const top = restore ? bookmark.scrollY : 0;
    window.scrollTo({ top, behavior: 'instant' });
    // Reapply after the Hero's layout refresh and native fragment restoration.
    // A historical #main-content anchor must not replace the street bookmark.
    const frame = requestAnimationFrame(() => window.scrollTo({ top, behavior: 'instant' }));
    document.title = 'Sidewalk — Independent design, new perspectives';
    return () => cancelAnimationFrame(frame);
  }, [location.key, location.state, navigationType]);
  useStreetTracking();
  return <main id="main-content" tabIndex={-1}>
    <Hero />
    <div className="street-layout" data-testid="street-layout">
      <DesignerNavigation />
      <div className="storefront-content" data-testid="storefront-content">{stores.map((store) => <Storefront key={store.id} store={store} />)}
        <footer className="street-footer" aria-label="About Sidewalk"><span className="footer-wordmark">Sidewalk</span><div className="footer-story"><p>{brandStory.paragraph}</p></div><FooterCrowd /></footer>
      </div>
      <AvatarArea street />
    </div>
  </main>;
}
