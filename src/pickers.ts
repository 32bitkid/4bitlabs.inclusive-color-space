import { type sRGBTuple, toHex } from '@4bitlabs/color-space/srgb';
import { clamp } from './clamp.js';
import { shirley } from './shirley.js';
import { toSRGB } from './to-srgb.js';
import type { InclusiveColorPicker, iTUVTuple } from './types.js';

type CreatePickerOptions = {
  mapping?: 'disc' | 'square';
};

export const createTUVPicker = (
  rSquared: number,
  options: CreatePickerOptions = {},
): InclusiveColorPicker<iTUVTuple> => {
  const { mapping = 'disc' } = options;
  const radius = rSquared ** 0.5;
  return (tanFair: number, blush: number, heat: number): iTUVTuple => {
    const v = clamp(-1, 1, heat / 100) * radius;
    const [c, d] =
      mapping === 'disc'
        ? shirley([tanFair / 100, -blush / 100])
        : [tanFair / 100, -blush / 100];
    const r2 = mapping === 'disc' ? Math.sqrt(rSquared - v ** 2) : radius;

    const t = c * r2;
    const u = d * r2;

    return ['inclusive-tuv', t, u, v];
  };
};

export function createSRGBPicker(
  rSquared: number,
  options?: CreatePickerOptions,
): InclusiveColorPicker<sRGBTuple> {
  const picker = createTUVPicker(rSquared, options);
  return (tanFair: number, blush: number, heat: number): sRGBTuple =>
    toSRGB(picker(tanFair, blush, heat));
}

export function createHexPicker(
  rSquared: number,
  options?: CreatePickerOptions,
): InclusiveColorPicker<string> {
  const picker = createSRGBPicker(rSquared, options);
  return (tanFair: number, blush: number, heat: number): string =>
    toHex(picker(tanFair, blush, heat));
}
