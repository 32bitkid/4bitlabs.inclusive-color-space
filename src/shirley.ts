const PI_OVER_4 = Math.PI / 4;
const PI_OVER_2 = Math.PI / 2.0;

// https://www.tandfonline.com/doi/abs/10.1080/10867651.1997.10487479
export const shirley = ([a, b]: [number, number]): [number, number] => {
  if (a === 0 && b === 0) return [0, 0];

  let r: number, phi: number;
  if (a ** 2 > b ** 2) {
    r = a;
    phi = PI_OVER_4 * (b / a);
  } else {
    r = b;
    phi = PI_OVER_2 - PI_OVER_4 * (a / b);
  }

  return [r * Math.cos(phi), r * Math.sin(phi)];
};
