import { expect, it } from 'vitest';
import { createHexPicker } from './pickers.js';

function gaussRng(
  μ: number = 0,
  σ: number = 1,
  { rng = Math.random }: { rng?: () => number } = {},
) {
  const u = 1 - rng();
  const v = rng();
  const z = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  return z * σ + μ;
}

const random = () => Math.random() * 200 - 100;

it('should make a splay of random values', () => {
  const p = createHexPicker(1.0);
  const colors = Array.from({ length: 25 }, () =>
    p(random(), random(), random()),
  );
  expect(colors).toMatchInlineSnapshot(`
    [
      "#e9cab8",
      "#bb8878",
      "#995e39",
      "#b48b71",
      "#c49481",
      "#945d27",
      "#eeae81",
      "#c8a58d",
      "#cdad92",
      "#e38d5a",
      "#985b42",
      "#de987f",
      "#be6535",
      "#cb9484",
      "#ad7b63",
      "#be702a",
      "#c77f49",
      "#a85e41",
      "#e5a667",
      "#dc8c48",
      "#b17c5e",
      "#b78f76",
      "#dd934e",
      "#caa16c",
      "#b28469",
    ]
  `);
});
