import type { sRGBTuple } from '@4bitlabs/color-space/srgb';
import { clamp } from './clamp.js';
import type { iPCATuple, iTUVTuple } from './types.js';

/**
 * Convert a TUV color-space tuple into sRGB color-space tuple.
 *
 * @param tuvTuple The source TUV tuple to convert.
 * @returns An equivalent color in the sRGB color-space.
 */
export function toSRGB([, t, u, v, alpha]: iTUVTuple): sRGBTuple {
  const pca: iPCATuple = [
    'inclusive-PCA',
    (t - 0.15) / 0.45,
    (v - 1.2 * t ** 2 + 0.2 * t + 0.655) / 1.84,
    u / 3.6,
  ];

  const r =
    28.77438370854 * pca[1] +
    36.78307445559 * pca[2] -
    19.69766918644 * pca[3] +
    187.1436241611;

  const g =
    35.38327306318 * pca[1] -
    2.009931981182 * pca[2] +
    47.93462563172 * pca[3] +
    137.1073825503;

  const b =
    36.14733717939 * pca[1] -
    43.54346996173 * pca[2] -
    28.50821294135 * pca[3] +
    108.2241610738;

  return alpha
    ? [
        'sRGB',
        clamp(0, 255, Math.floor(r)),
        clamp(0, 255, Math.floor(g)),
        clamp(0, 255, Math.floor(b)),
        alpha,
      ]
    : [
        'sRGB',
        clamp(0, 255, Math.floor(r)),
        clamp(0, 255, Math.floor(g)),
        clamp(0, 255, Math.floor(b)),
      ];
}
