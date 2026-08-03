# @4bitlabs/inclusive-color-space

[![License][license]][npm]
[![NPM Version][version]][npm]
[![NPM Downloads][dl]][npm]
[![Ko-fi][kofibadge]][kofi]

[npm]: https://www.npmjs.com/package/@4bitlabs/inclusive-color-space
[version]: https://img.shields.io/npm/v/%404bitlabs%2Finclusive-color-space
[license]: https://img.shields.io/npm/l/%404bitlabs%2Finclusive-color-space
[dl]: https://img.shields.io/npm/dy/%404bitlabs%2Finclusive-color-space
[kofibadge]: https://shields.io/badge/ko--fi-donate-ff5f5f?logo=ko-fi&style=for-the-badgeKo-fi
[kofi]: https://ko-fi.com/thirty-two

Adapted from [https://toneyalexander.github.io/inclusive-color-space][link] with a few changes:

```ts
function picker<T>(tanFair: number, blush: number, temperate: number): T;
```

The all the arguments are mapped to [&minus;100, 100], as opposed to the original implementation that is [&minus;1, 1].

| Aspect        | Argument       | Range             | [Original][link] Variable | 
|---------------|----------------|-------------------|:-------------------------:|
| Deep&ndash;Fair | `tanFair`     | [&minus;100, 100] |            `T`            |
| Flushed&ndash;Ochre  | `blush`       | [&minus;100, 100] |            `U`            |
| Cool&ndash;Warm      | `temperature` | [&minus;100, 100] |            `V`            |

_By default_, the pickers will map the square `tanFair`/`blush` X/Y square-space onto the
disc constrained by `temperature` within the domain sphere using [Shirley-Chiu "A Low Distortion Map Between Disk and Square"][shirley].

## Examples

Using the `default` color picker.

```ts
import skintone from '@4bitlabs/inclusive-color-space';

const skinColor = skintone(0, 0, 0); // '#be7c50'
```

<svg width="5rem" height="5rem" ><rect width="5rem" height="5rem" fill="#be7c50"></svg>

## Variations

| Aspect       | Arguments              |           |                                                                                                 |
|--------------|------------------------|:----------|------------------------------------------------------------------------------------------------:|
| Tanner       | `skinTones(-75, 0, 0)` | `#6b3523` | <svg width="2.5rem" height="2.5rem" ><rect width="2.5rem" height="2.5rem" fill="#6b3523"></svg> |
| Fairer       | `skinTones(75, 0, 0)`  | `#e8c5ae` | <svg width="2.5rem" height="2.5rem" ><rect width="2.5rem" height="2.5rem" fill="#e8c5ae"></svg> |
| &minus;Blush | `skinTones(0, -75, 0)` | `#b98849` | <svg width="2.5rem" height="2.5rem" ><rect width="2.5rem" height="2.5rem" fill="#b98849"></svg> |
| +Blush       | `skinTones(0, 75, 0)`  | `#c37057` | <svg width="2.5rem" height="2.5rem" ><rect width="2.5rem" height="2.5rem" fill="#c37057"></svg> |
| Cooler       | `skinTones(0, 0, -75)` | `#ac7d66` | <svg width="2.5rem" height="2.5rem" ><rect width="2.5rem" height="2.5rem" fill="#ac7d66"></svg> |
| Warmer       | `skinTones(0, 0, 75)`  | `#d17b3a` | <svg width="2.5rem" height="2.5rem" ><rect width="2.5rem" height="2.5rem" fill="#d17b3a"></svg> |

> [!warning] 
> These values _do not_ directly map to the original implementation; namely `blush` is inverted from the `U` variable of 
> the reference implementation.

## Advanced

Creating a new picker with a custom `r²` value, you can use the exports from `@4bitlabs/inclusive-color-space/advanced`

```ts
import { createHexPicker } from '@4bitlabs/inclusive-color-space/advanced'

const skinTones = createHexPicker(2.25)
```

You can also create non-sphere constrained pickers by passing `{ constrained: false }`. This
will act a lot more like the original implementation, as written, but can produce some anomolous 
values, especially at higher `r²` sizes. 

```ts
import { createHexPicker } from '@4bitlabs/inclusive-color-space/advanced'

// Create a picker with the default r² value, but mapped to the temperature disc
const skinTones = createHexPicker(1.5, { mapping: 'square' })
```

[link]: https://toneyalexander.github.io/inclusive-color-space/#picker-ui
[shirley]: https://www.tandfonline.com/doi/abs/10.1080/10867651.1997.10487479

This package, also exports more specific colorpsace pickers than the default hex generator, when more control is required. 
See the code for details:

```ts
import { createTUVPicker, createSRGBPicker } from '@4bitlabs/inclusive-color-space/advanced';

const srgbPicker = createSRGBPicker(1.5);
const srgbTuple = srgbPicker(0, 0, 0); // ["sRGB", 190, 124, 80]

/* or */

const tuvPicker = createTUVPicker(1.5);
const tuvTuple = tuvPicker(0, 0, 0); // ["inclusive-tuv", 0.43301270189221924, -0.4330127018922193, 0]
```
