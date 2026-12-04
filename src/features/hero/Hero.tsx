import { AssetImage } from '../../components/media/AssetImage';
import { useRef } from 'react';
import { heroHouses, storeById, stores } from '../../data/catalog';
import { goToStore } from '../../utils/scroll';
import { useHeroSequence } from './useHeroSequence';
import { HeroWalker } from './HeroWalker';
import { useScrollWalk } from '../avatar/useScrollWalk';

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const companion = useRef<HTMLDivElement>(null);
  useHeroSequence(root);
  useScrollWalk(companion);
  return <section ref={root} className="hero-story" aria-label="Independent designer street" data-stage="houses" data-progress="0">
    <div className="hero-stage">
      <div className="hero-houses" style={{ gridTemplateColumns: heroHouses.map(house => `${house.width}fr`).join(' ') }}>
        {heroHouses.map(house => {
          const store = house.storeId ? storeById[house.storeId] : null;
          const name = store?.name ?? 'SQUARE CIRCLE';
          const label = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
          const artwork = <AssetImage src={house.src} alt="" width={house.width} height={house.height} loading="eager" fetchPriority="high" decoding="async" draggable={false} />;
          return <figure key={house.id} className="hero-house" data-hero-house={house.id} data-store-target={house.storeId ?? undefined} aria-hidden={store ? undefined : true} style={{ '--roof-top': `${house.roofTop}%`, '--house-label-color': house.hoverColor } as React.CSSProperties}>
            {store ? <a className="house-front" href={`#${store.id}`} aria-label={store.name} draggable={false} onClick={event => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault(); goToStore(store.id);
            }}>{artwork}<span className="house-name" aria-hidden="true">{label}</span></a> : <span className="house-front">{artwork}<span className="house-name" aria-hidden="true">{label}</span></span>}
          </figure>;
        })}
      </div>
      <div className="hero-copy-position"><div className="hero-copy">
        <p className="hero-subtitle">Independent labels. Shanghai perspective.</p>
        <h1 className="hero-slogan">Go where your <br /><em>taste</em> takes you.</h1>
        <a className="text-link hero-cta" href={`#${stores[0].id}`} onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault(); goToStore(stores[0].id);
        }}>scroll down to take a walk</a>
      </div></div>
      <div ref={companion} className="hero-companion" data-motion="idle" data-direction="down">
        <div className="hero-companion-stroll"><HeroWalker /></div>
      </div>
      <div className="hero-colophon"><span>A street of independent points of view.</span><span>{stores.filter(store => store.source).length} independent labels to discover.</span></div>
    </div>
  </section>;
}
