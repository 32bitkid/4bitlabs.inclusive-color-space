export const clamp = (min: number, max: number, val: number): number =>
  Math.max(min, Math.min(max, val));
