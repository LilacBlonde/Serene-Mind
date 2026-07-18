export interface Point {
  x: number;
  y: number;
}

/** Ramer-Douglas-Peucker simplification, so freehand jitter doesn't create thousands of points. */
export function simplifyPath(points: Point[], epsilon: number): Point[] {
  if (points.length < 3) return points;

  let maxDist = 0;
  let index = 0;
  const first = points[0];
  const last = points[points.length - 1];

  for (let i = 1; i < points.length - 1; i++) {
    const dist = perpendicularDistance(points[i], first, last);
    if (dist > maxDist) {
      maxDist = dist;
      index = i;
    }
  }

  if (maxDist > epsilon) {
    const left = simplifyPath(points.slice(0, index + 1), epsilon);
    const right = simplifyPath(points.slice(index), epsilon);
    return [...left.slice(0, -1), ...right];
  }

  return [first, last];
}

function perpendicularDistance(point: Point, lineStart: Point, lineEnd: Point): number {
  const dx = lineEnd.x - lineStart.x;
  const dy = lineEnd.y - lineStart.y;
  const lengthSq = dx * dx + dy * dy;

  if (lengthSq === 0) {
    return Math.hypot(point.x - lineStart.x, point.y - lineStart.y);
  }

  const t = ((point.x - lineStart.x) * dx + (point.y - lineStart.y) * dy) / lengthSq;
  const projX = lineStart.x + t * dx;
  const projY = lineStart.y + t * dy;
  return Math.hypot(point.x - projX, point.y - projY);
}

export function distanceBetween(a: Point, b: Point): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

export function pathLength(points: Point[]): number {
  let length = 0;
  for (let i = 1; i < points.length; i++) {
    length += distanceBetween(points[i - 1], points[i]);
  }
  return length;
}

export interface PathSample {
  point: Point;
  angle: number;
}

/**
 * Walks the polyline and returns the position + tangent angle at a given
 * arc-length distance from the start. Distances beyond the path clamp to the end.
 */
export function samplePathAtDistance(points: Point[], distance: number): PathSample | null {
  if (points.length === 0) return null;
  if (points.length === 1) return { point: points[0], angle: 0 };

  if (distance <= 0) {
    const a = points[0];
    const b = points[1];
    return { point: a, angle: Math.atan2(b.y - a.y, b.x - a.x) };
  }

  let travelled = 0;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const segmentLength = distanceBetween(a, b);

    if (travelled + segmentLength >= distance) {
      const remaining = distance - travelled;
      const t = segmentLength === 0 ? 0 : remaining / segmentLength;
      const angle = Math.atan2(b.y - a.y, b.x - a.x);
      return {
        point: { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t },
        angle,
      };
    }
    travelled += segmentLength;
  }

  const last = points[points.length - 1];
  const secondLast = points[points.length - 2];
  return {
    point: last,
    angle: Math.atan2(last.y - secondLast.y, last.x - secondLast.x),
  };
}
