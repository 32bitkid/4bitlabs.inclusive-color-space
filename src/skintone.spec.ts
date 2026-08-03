import { describe, expect, it } from 'vitest';
import {
  createHexPicker,
  createSRGBPicker,
  createTUVPicker,
} from './pickers.js';

describe('skintone picker', () => {
  it.each<[[t: number, u: number, v: number], hex: string]>([
    [[0, 0, 0], '#be7c50'],
    [[100, 0, 0], '#edded7'],
    [[-100, 0, 0], '#471e1e'],
    [[0, 0, 100], '#d77b33'],
    [[0, 0, -100], '#a67d6d'],
  ])('should map $0 to $1', (args, hex) => {
    const skintone = createHexPicker(1.5);
    const toneHex = skintone(...args);
    expect(toneHex).toStrictEqual(hex);
  });

  it.each<[[t: number, u: number, v: number], hex: string]>([
    [[-100, 100, 0], '#762e2b'],
    [[100, 100, 0], '#ecb5ae'],
    [[100, -100, 0], '#e2cda0'],
    [[-100, -100, 0], '#6d451d'],
  ])('should constrain $0 to sphere $1', (args, hex) => {
    const skintone = createHexPicker(1.5);
    const toneHex = skintone(...args);
    expect(toneHex).toStrictEqual(hex);
  });

  it.each<[[t: number, u: number, v: number], hex: string]>([
    [[-100, 100, 50], '#8e371f'],
    [[100, 100, 50], '#f4ad90'],
    [[100, -100, 50], '#ecc184'],
    [[-100, -100, 50], '#864b13'],

    [[-100, 100, -50], '#76393c'],
    [[100, 100, -50], '#dbaead'],
    [[100, -100, -50], '#d3c2a1'],
    [[-100, -100, -50], '#6d4d30'],
  ])('should constrain $0 to sphere $1', (args, hex) => {
    const skintone = createHexPicker(1.5);
    const toneHex = skintone(...args);
    expect(toneHex).toStrictEqual(hex);
  });

  it.each<[[t: number, u: number, v: number], hex: string]>([
    [[-100, 100, 0], '#4e0e28'],
    [[100, 100, 0], '#f4cee1'],
    [[100, -100, 0], '#e7eece'],
    [[-100, -100, 0], '#402e14'],

    [[-100, 100, 50], '#5a0d19'],
    [[100, 100, 50], '#ffcdd3'],
    [[100, -100, 50], '#f3eebf'],
    [[-100, -100, 50], '#4c2e06'],

    [[-100, 100, -50], '#410e36'],
    [[100, 100, -50], '#e8cef0'],
    [[100, -100, -50], '#daefdc'],
    [[-100, -100, -50], '#342f23'],
  ])('should not constrain values $0 to sphere $1', (args, hex) => {
    const skintone = createHexPicker(1.5, { mapping: 'square' });
    const toneHex = skintone(...args);
    expect(toneHex).toStrictEqual(hex);
  });

  it('test', () => {
    expect(createSRGBPicker(1.5)(0, 0, 0)).toMatchInlineSnapshot(`
      [
        "sRGB",
        190,
        124,
        80,
      ]
    `);
    expect(createTUVPicker(1.5)(50, 50, 0)).toMatchInlineSnapshot(`
      [
        "inclusive-tuv",
        0.43301270189221924,
        -0.4330127018922193,
        0,
      ]
    `);
  });
});
