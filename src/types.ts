export type iPCATuple = [
  'inclusive-PCA',
  x: number,
  y: number,
  z: number,
  a?: number,
];
export type iTUVTuple = [
  'inclusive-tuv',
  t: number,
  u: number,
  v: number,
  a?: number,
];

export type InclusiveColorPicker<T> = (
  tanFair: number,
  blush: number,
  temperature: number,
) => T;
