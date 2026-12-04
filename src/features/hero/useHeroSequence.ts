import { useLayoutEffect } from 'react';
import type { RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { heroHouses } from '../../data/catalog';
import { housePlacement } from '../../animations/heroGeometry';
import type { Pose } from '../../animations/heroGeometry';
import { headerHeight } from '../../utils/scroll';

gsap.registerPlugin(ScrollTrigger);

export function useHeroSequence(rootRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    const surface = root?.closest<HTMLElement>('.app-surface');
    if (!root || !surface) return;
    const stage = root.querySelector<HTMLElement>('.hero-stage')!;
    const copy = root.querySelector<HTMLElement>('.hero-copy')!;
    const companion = root.querySelector<HTMLElement>('.hero-companion')!;
    const navigation = surface.querySelector<HTMLElement>('.designer-rail')!;
    const navigationInner = navigation.querySelector<HTMLElement>('.rail-inner')!;
    const avatar = surface.querySelector<HTMLElement>('.avatar-rail')!;
    const streetWalker = avatar.querySelector<HTMLElement>('.your-avatar-walker')!;
    const streetFigure = streetWalker.querySelector<HTMLElement>('.pixel-avatar')!;
    const street = surface.querySelector<HTMLElement>('.street-layout')!;
    const houses = root.querySelector<HTMLElement>('.hero-houses')!;
    const images = Array.from(root.querySelectorAll<HTMLElement>('[data-hero-house]'));
    const firstStoreContent = surface.querySelectorAll('.storefront:first-child > *');
    let placements: Pose[] = [];
    let companionPath = { fromX: 0, fromY: 0, toX: 0, toY: 0, toScale: 1 };
    const measure = () => {
      const rect = stage.getBoundingClientRect();
      const houseRect = houses.getBoundingClientRect();
      const entryY = houseRect.bottom - rect.top + 12;
      // Align the sidewalk's starting line to the Hero, rather than sending the
      // user diagonally upward to the former fixed stage offset.
      surface.style.setProperty('--hero-entry-stage-top', `${entryY - streetWalker.offsetTop}px`);
      // The street may still be below the viewport. Its sticky companion's
      // resting position is measured relative to its stage, without walk offset.
      companionPath = {
        fromX: houseRect.left - rect.left + houseRect.width / 2 - companion.offsetWidth / 2,
        fromY: entryY,
        toX: streetWalker.parentElement!.getBoundingClientRect().left + streetWalker.offsetLeft - streetFigure.offsetWidth / 2 - rect.left,
        toY: entryY,
        toScale: streetFigure.offsetWidth / companion.offsetWidth,
      };
      const innerRect = navigationInner.getBoundingClientRect();
      const innerStyle = getComputedStyle(navigationInner);
      // Narrow-window rails are sticky in their grid tracks. Measure their
      // resting viewport position even before the street reaches the viewport.
      const navigationTop = innerStyle.position === 'sticky'
        ? parseFloat(innerStyle.top) - innerRect.height / 2
        : innerRect.top;
      placements = heroHouses.map((house, index) => {
        const targetId = house.storeId ?? heroHouses.at(-2)!.storeId;
        const link = navigation.querySelector<HTMLElement>(`[data-designer-id="${targetId}"]`) !;
        const target = link.getBoundingClientRect();
        const figure = images[index];
        return housePlacement({ x: houseRect.left - rect.left + figure.offsetLeft, y: houseRect.top - rect.top + figure.offsetTop, width: figure.offsetWidth, height: figure.offsetHeight }, { x: target.left - rect.left, y: target.top - innerRect.top + navigationTop - headerHeight(), height: target.height });
      });
    };
    const handoffNavigation = (arrived: boolean) => {
      // Keep keyboard focus on the corresponding entrance when it changes form.
      const focused = document.activeElement as HTMLElement | null;
      if (arrived && focused && houses.contains(focused)) {
        navigation.inert = false;
        const id = focused.closest<HTMLElement>('[data-store-target]')?.dataset.storeTarget;
        navigation.querySelector<HTMLElement>(`[data-designer-id="${id}"]`)?.focus({ preventScroll: true });
      } else if (!arrived && focused && navigation.contains(focused)) {
        houses.inert = false;
        const id = focused.dataset.designerId;
        houses.querySelector<HTMLElement>(`[data-store-target="${id}"] a`)?.focus({ preventScroll: true });
      }
      houses.inert = arrived;
      houses.setAttribute('aria-hidden', String(arrived));
      navigation.inert = !arrived;
    };
    let previouslyArrived = false;
    const announceArrival = (arrived: boolean) => {
      if (arrived && !previouslyArrived) window.dispatchEvent(new Event('sidewalk:avatar-arrived'));
      previouslyArrived = arrived;
    };
    const setAccessiblePhase = (progress: number) => {
      root.dataset.progress = progress.toFixed(4);
      root.dataset.stage = progress < .12 ? 'houses' : progress < .92 ? 'gathering' : 'street';
      copy.inert = progress > .55;
      handoffNavigation(progress >= .82);
      const arrived = progress >= .5;
      surface.dataset.heroWalkerDocked = String(arrived && progress < 1);
      companion.setAttribute('aria-hidden', String(arrived));
      streetWalker.setAttribute('aria-hidden', String(!arrived));
      streetWalker.inert = !arrived;
      announceArrival(arrived);
    };
    const media = gsap.matchMedia();
    media.add({ reduced: '(prefers-reduced-motion: reduce)', animated: '(prefers-reduced-motion: no-preference)' }, (context) => {
      measure();
      const reduced = context.conditions?.reduced;
      gsap.set(surface, { '--street-reveal': 0 });
      gsap.set([navigation, avatar], { autoAlpha: 0 });
      gsap.set(streetWalker, { autoAlpha: 0 });
      gsap.set(companion, { x: companionPath.fromX, y: companionPath.fromY, scale: 1, autoAlpha: 1 });
      gsap.set(images, { x: 0, y: 0, scale: 1, opacity: 1, transformOrigin: '0 0' });
      setAccessiblePhase(0);

      if (reduced) {
        const showStreet = (visible: boolean) => {
          gsap.set([navigation, avatar], { autoAlpha: visible ? 1 : 0 });
          gsap.set(surface, { '--street-reveal': visible ? 1 : 0 });
          surface.dataset.heroWalkerDocked = 'false';
          handoffNavigation(visible);
          gsap.set(streetWalker, { autoAlpha: 1 });
          gsap.set(companion, { autoAlpha: visible ? 0 : 1 });
          companion.setAttribute('aria-hidden', String(visible));
          streetWalker.setAttribute('aria-hidden', String(!visible));
          streetWalker.inert = !visible;
          announceArrival(visible);
          // The houses stay static and leave with native document scrolling.
          root.dataset.stage = visible ? 'street' : 'houses';
          root.dataset.progress = visible ? '1.0000' : '0.0000';
          copy.inert = visible;
        };
        const trigger = ScrollTrigger.create({
          // Enter just before the exact CTA destination; a zero-progress trigger
          // otherwise leaves the navigation hidden until one more pixel scrolls.
          id: 'sidewalk-hero-reduced', trigger: street, start: () => `top ${headerHeight() + 1}`, end: 'max',
          onEnter: () => showStreet(true), onLeaveBack: () => showStreet(false),
          onRefresh: (self) => {
            measure();
            gsap.set(companion, { x: companionPath.fromX, y: companionPath.fromY });
            gsap.set(images, { x: 0, y: 0, scale: 1, opacity: 1 });
            showStreet(window.scrollY >= self.start);
          },
        });
        return () => trigger.kill();
      }

      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          id: 'sidewalk-hero', trigger: root, start: () => `top ${headerHeight()}`, end: 'bottom bottom',
          scrub: true, invalidateOnRefresh: true,
          onRefreshInit: measure,
          onUpdate: (self) => setAccessiblePhase(self.progress),
          onRefresh: (self) => setAccessiblePhase(self.progress),
        },
      });
      images.forEach((image, index) => {
        timeline.fromTo(image, { x: 0, y: 0, scale: 1, opacity: 1, rotation: 0 }, {
          x: () => placements[index].x, y: () => placements[index].y,
          rotation: 0, scale: () => placements[index].scale,
          ease: 'power2.inOut', duration: .85,
        }, 0);
        timeline.to(image, { opacity: 0, duration: .12 }, .78);
      });
      timeline.to(copy, { y: -38, scale: .96, autoAlpha: 0, duration: .36 }, .08);
      timeline.to(root.querySelector('.hero-colophon'), { autoAlpha: 0, duration: .2 }, .14);
      timeline.to(surface, { '--street-reveal': 1, duration: .5 }, .35);
      timeline.to(navigation, { autoAlpha: 1, duration: .18 }, .82);
      timeline.to(avatar, { autoAlpha: 1, duration: .1 }, .4);
      timeline.fromTo(companion, {
        x: () => companionPath.fromX, y: () => companionPath.fromY, scale: 1, '--patrol-distance': '35px',
      }, {
        x: () => companionPath.toX, y: () => companionPath.toY,
        scale: () => companionPath.toScale,
        '--patrol-distance': '0px', duration: .45, ease: 'power1.inOut',
      }, .05);
      // Exchange the default introduction for the persisted wardrobe only once
      // both figures occupy the same spot. Reverse scrolling undoes the handoff.
      timeline.set(companion, { autoAlpha: 0 }, .5);
      timeline.set(streetWalker, { autoAlpha: 1 }, .5);
      timeline.fromTo(firstStoreContent, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: .58 }, .42);
      return () => { timeline.scrollTrigger?.kill(); timeline.kill(); };
    });
    // One post-layout refresh reconciles direct page loads and restored positions.
    const refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(refreshFrame);
      media.revert();
      delete surface.dataset.heroWalkerDocked;
      surface.style.removeProperty('--hero-entry-stage-top');
      houses.inert = false;
      houses.removeAttribute('aria-hidden');
      copy.inert = false;
      navigation.inert = false;
      streetWalker.inert = false;
      streetWalker.removeAttribute('aria-hidden');
    };
  }, [rootRef]);
}
