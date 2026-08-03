import { type sRGBTuple, toHex } from '@4bitlabs/color-space/srgb';
import { clamp } from './clamp.js';
import { shirley } from './shirley.js';
import { toSRGB } from './to-srgb.js';
import type { InclusiveColorPicker, iTUVTuple } from './types.js';

export type CreatePickerOptions = {
  /**
   * @defaultValue `"disc"`
   *
   * The coordinate mapping to use for components.
   *
   * - `"disc"` remaps the \[&minus;100, +100\] coordinate space to a disc using [Shirley-Chiu Disk-and-Square Mapping][shirley].
   * - `"square"` leaves the \[&minus;100, +100\] coordinate space untouched. This will match closely match the reference implementation.
   *
   * [shirley]: https://www.tandfonline.com/doi/abs/10.1080/10867651.1997.10487479
   */
  mapping?: 'disc' | 'square';
};

/**
 * Create a color picker that returns an Inclusive-Color-Space `TUV` tuple.
 *
 * @param rSquared the radius of the sphere in the skin-tone color-space.
 * @param options.mapping
 */
export const createTUVPicker = (
  rSquared: number,
  options: CreatePickerOptions = {},
): InclusiveColorPicker<iTUVTuple> => {
  const { mapping = 'disc' } = options;
  const radius = rSquared ** 0.5;
  return (deepFair: number, blush: number, heat: number): iTUVTuple => {
    const v = clamp(-1, 1, heat / 100) * radius;
    const [c, d] =
      mapping === 'disc'
        ? shirley([deepFair / 100, -blush / 100])
        : [deepFair / 100, -blush / 100];
    const r2 = mapping === 'disc' ? Math.sqrt(rSquared - v ** 2) : radius;

    const t = c * r2;
    const u = d * r2;

    return ['inclusive-tuv', t, u, v];
  };
};

/**
 * Create a color picker that returns sRGB color-space.
 *
 * @param rSquared the radius of the sphere in the skin-tone color-space.
 * @param options.mapping
 */
export function createSRGBPicker(
  rSquared: number,
  options?: CreatePickerOptions,
): InclusiveColorPicker<sRGBTuple> {
  const picker = createTUVPicker(rSquared, options);
  return (deepFair: number, blush: number, heat: number): sRGBTuple =>
    toSRGB(picker(deepFair, blush, heat));
}

/**
 * Create a color picker that returns hex-string (`#RRGGBB`).
 *
 * @param rSquared the radius of the sphere in the skin-tone color-space.
 * @param options.mapping
 *
 * @example
 * import { createHexPicker } from '@4bitlabs/inclusive-color-space/advanced';
 *
 * // create a generator with a custom rSquared value
 * const mySkinTones = createHexPicker(10.0);
 * const skinColor = mySkinTones(+20.0, -15.5, -5.0);
 */
export function createHexPicker(
  rSquared: number,
  options?: CreatePickerOptions,
): InclusiveColorPicker<string> {
  const picker = createSRGBPicker(rSquared, options);
  return (deepFair: number, blush: number, heat: number): string =>
    toHex(picker(deepFair, blush, heat));
}
