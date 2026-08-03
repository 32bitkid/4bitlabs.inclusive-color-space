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

A simple color-generator for procedurally-generated "realistic" skin-tones. Adapted from 
[https://toneyalexander.github.io/inclusive-color-space][link] with a few adjustments.

[link]: https://toneyalexander.github.io/inclusive-color-space/#picker-ui

## Quick-start

Using the `default` color picker.

```ts
import skintone from '@4bitlabs/inclusive-color-space';

const skinColor = skintone(0, 0, 0); // '#be7c50'
```

<svg width="5rem" height="5rem" ><rect width="5rem" height="5rem" fill="#be7c50"></svg>

## Variations

| Aspect       | Arguments              |           |                                                                                                 |
|--------------|------------------------|:----------|------------------------------------------------------------------------------------------------:|
| Deeper       | `skinTones(-75, 0, 0)` | `#6b3523` | <svg width="2.5rem" height="2.5rem" ><rect width="2.5rem" height="2.5rem" fill="#6b3523"></svg> |
| Fairer       | `skinTones(75, 0, 0)`  | `#e8c5ae` | <svg width="2.5rem" height="2.5rem" ><rect width="2.5rem" height="2.5rem" fill="#e8c5ae"></svg> |
| &minus;Blush | `skinTones(0, -75, 0)` | `#b98849` | <svg width="2.5rem" height="2.5rem" ><rect width="2.5rem" height="2.5rem" fill="#b98849"></svg> |
| +Blush       | `skinTones(0, 75, 0)`  | `#c37057` | <svg width="2.5rem" height="2.5rem" ><rect width="2.5rem" height="2.5rem" fill="#c37057"></svg> |
| Cooler       | `skinTones(0, 0, -75)` | `#ac7d66` | <svg width="2.5rem" height="2.5rem" ><rect width="2.5rem" height="2.5rem" fill="#ac7d66"></svg> |
| Warmer       | `skinTones(0, 0, 75)`  | `#d17b3a` | <svg width="2.5rem" height="2.5rem" ><rect width="2.5rem" height="2.5rem" fill="#d17b3a"></svg> |