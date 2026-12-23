/** Depth in metres of a point in the sea, from pressure in decibars and latitude in degrees (Saunders and Fofonoff's method, UNESCO 1983). */
export function seaDepth(decibars: number, latitudeDeg: number): number {
  const s = Math.sin(latitudeDeg / 57.29578);
  const x = s * s;
  const gravity = 9.780318 * (1 + (5.2788e-3 + 2.36e-5 * x) * x) + 1.092e-6 * decibars;
  const column = (((-1.82e-15 * decibars + 2.279e-10) * decibars - 2.2512e-5) * decibars + 9.726599) * decibars;
  return column / gravity;
}
