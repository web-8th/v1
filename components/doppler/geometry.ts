// The ring set from the Web8th logo: 14 circles. Each ring out is 7 units larger and its
// centre sits (6, 2) further along, so the rings bunch up on one side and spread on the
// other, like sound from a moving source.
export const RING_COUNT = 14;
export const RING_INNER = 80;
export const RING_STEP = 7;
export const RING_SHIFT = { x: 6, y: 2 };

export const ringOuter = (count: number, inner: number) =>
  inner + RING_STEP * (count - 1);
