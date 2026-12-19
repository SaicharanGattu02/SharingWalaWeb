type Coordinate = [longitude: number, latitude: number];

/** MapLibre expects southwest and northeast corners, not a start/end pair. */
export function routeBounds([a, b]: Coordinate, [c, d]: Coordinate): [Coordinate, Coordinate] {
  let west = Math.min(a, c);
  let east = Math.max(a, c);
  // Cross the date line only when it gives the shorter span.
  if (east - west > 180) [west, east] = [east, west + 360];
  return [[west, Math.min(b, d)], [east, Math.max(b, d)]];
}
