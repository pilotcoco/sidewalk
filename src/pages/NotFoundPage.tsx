import { useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { browsingStore } from '../state/browsing/browsing';

export function NotFoundPage() {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    browsingStore.update((state) => ({ ...state, pageType: 'not-found' }));
    document.title = 'Store not found — Sidewalk';
  }, []);
  return <main id="main-content" tabIndex={-1} className="not-found"><p className="eyebrow">A turn off the street</p><h1>This store isn’t here.</h1><p>Let’s find your way back to the designers.</p><Link className="text-link" to="/" state={{ restoreStreet: true }}>Back to the street</Link></main>;
}
