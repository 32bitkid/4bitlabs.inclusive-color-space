/**
 * A pre-made color-picker, initialized with `rSquared` value of `1.5`, that returns a hex-string (`#RRGGBB`). This
 * `rSquared` value provides a "good variety while maintaining realism".
 *
 * @example
 * import skintones from '@4bitlabs/inclusive-color-space';
 *
 * const zeroTone = skintones(0, 0, 0);
 * const darkerTone = skintones(-20, 0, 0);
 * const fairerTone = skintones(+20, 0, 0);
 *
 * @example
 * import skintones from '@4bitlabs/inclusive-color-space';
 *
 * const random = () => Math.random() * 200 - 100; // [-100, +100]
 * const randomTone = skintones(random(), random(), random());
 *
 * @remarks
 * {@include ../samples/default-samples.md}
 *
 * @see {@link https://toneyalexander.github.io/inclusive-color-space/#r2}
 *
 * @module
 */

import { createHexPicker } from './pickers.js';

/**
 * A pre-made color-picker, initialized with `rSquared` value of `1.5`, that returns a hex-string (`#RRGGBB`). This
 * `rSquared` value provides a "good variety while maintaining realism".
 *
 * @hidden
 */
const defaultHexPicker = createHexPicker(1.5);

export default defaultHexPicker;
