import type { CSSProperties } from 'react';
import visitors from '../../data/footerVisitors.json';
import { PixelAvatar } from './PixelAvatar';

// Authored fashion illustrations, independent of store presence and user state.
export function FooterCrowd() {
  return <div className="footer-crowd" role="group" aria-label="Eight independent styles">
    {visitors.map(visitor => <div key={visitor.id} className="footer-visitor" data-footer-visitor={visitor.id} style={{ '--crowd-duration': `${visitor.duration}s`, '--crowd-delay': `${visitor.delay}s`, '--crowd-offset': `${visitor.offset}px` } as CSSProperties}>
      <PixelAvatar layers={visitor.layers} label={visitor.label} />
    </div>)}
  </div>;
}
