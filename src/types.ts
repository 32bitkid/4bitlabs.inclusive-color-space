/**
 * A tuple of [X, Y, Z] in the Principal Component Analysis (PCA) space as defined by https://toneyalexander.github.io/inclusive-color-space/#pca.
 */
export type iPCATuple = [
  'inclusive-PCA',
  x: number,
  y: number,
  z: number,
  alpha?: number,
];

/**
 * A tuple of [T, U, V] in TUV space as defined by https://toneyalexander.github.io/inclusive-color-space/#fitting.
 */
export type iTUVTuple = [
  'inclusive-tuv',
  t: number,
  u: number,
  v: number,
  alpha?: number,
];

/**
 *
 */
export type InclusiveColorPicker<T> = (
  deepFair: number,
  blush: number,
  temperature: number,
) => T;
