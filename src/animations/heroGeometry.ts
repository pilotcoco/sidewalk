export interface Pose { x: number; y: number; scale: number; rotation: number }
export interface HouseBounds { x: number; y: number; width: number; height: number }
export interface NavTarget { x: number; y: number; height: number }

// Translation is relative to each house's natural grid position. Measuring this
// position without transforms makes scroll refresh and reverse motion stable.
export function housePlacement(house: HouseBounds, target: NavTarget): Pose {
  const scale = Math.min(22 / house.width, 28 / house.height);
  return { x: target.x - house.x, y: target.y + (target.height - house.height * scale) / 2 - house.y, scale, rotation: 0 };
}
