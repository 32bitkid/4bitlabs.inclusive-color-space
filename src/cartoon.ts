/**
 * A pre-made color-picker, initialized with `rSquared` value of `2.5`, that returns a hex-string (`#RRGGBB`). This
 * `rSquared` value provides a "cartoonish - random selection will have occasional outliers".
 *
 * @example
 * import cartoonTones from '@4bitlabs/inclusive-color-space/cartoon';
 *
 * const zeroTone = cartoonTones(0, 0, 0);
 * const darkerTone = cartoonTones(-20, 0, 0);
 * const fairerTone = cartoonTones(+20, 0, 0);
 *
 * @example
 * import cartoonTones from '@4bitlabs/inclusive-color-space';
 *
 * const random = () => Math.random() * 200 - 100; // [-100, +100]
 * const randomTone = cartoonTones(random(), random(), random());
 *
 * @remarks
 * {@include ../samples/cartoon-samples.md}
 *
 *
 * @see {@link https://toneyalexander.github.io/inclusive-color-space/#r2}
 *
 * @module
 */

import { createHexPicker } from './pickers.js';

/**
 * A pre-made color-picker, initialized with `rSquared` value of `2.5`, that returns a hex-string (`#RRGGBB`). This
 * `rSquared` value provides a "cartoonish - random selection will have occasional outliers".
 *
 * @hidden
 */
const cartoonHexPicker = createHexPicker(2.5);

export default cartoonHexPicker;
