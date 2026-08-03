/**
 * A pre-made color-picker, initialized with `rSquared` value of `1.0`, that returns a hex-string (`#RRGGBB`). This
 * `rSquared` value provides a "minimum value to have decent variety when randomly picking".
 *
 *
 * @example
 * import subtleTones from '@4bitlabs/inclusive-color-space/subtle';
 *
 * const zeroTone = subtleTones(0, 0, 0);
 * const darkerTone = subtleTones(-20, 0, 0);
 * const fairerTone = subtleTones(+20, 0, 0);
 *
 * @example
 * import subtleTones from '@4bitlabs/inclusive-color-space';
 *
 * const random = () => Math.random() * 200 - 100; // [-100, +100]
 * const randomTone = subtleTones(random(), random(), random());
 *
 * @remarks
 * {@include ../samples/subtle-samples.md}
 *
 * @see {@link https://toneyalexander.github.io/inclusive-color-space/#r2}
 *
 * @module
 */

import { createHexPicker } from './pickers.js';

/**
 * A pre-made color-picker, initialized with `rSquared` value of `1.0`, that returns a hex-string (`#RRGGBB`). This
 * `rSquared` value provides a "minimum value to have decent variety when randomly picking".
 *
 * @hidden
 */
const subtleHexPicker = createHexPicker(1.0);

export default subtleHexPicker;
