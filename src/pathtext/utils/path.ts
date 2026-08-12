import type { Point } from '../types';

/** Freehand input below this total length is treated as an accidental tap. */
const MIN_PATH_LENGTH = 24;

export function distance(a: Point, b: Point): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

export function polylineLength(points: Point[]): number {
  let total = 0;
  for (let i = 1; i < points.length; i++) total += distance(points[i - 1], points[i]);
  return total;
}

export function isUsablePath(points: Point[]): boolean {
  return points.length >= 2 && polylineLength(points) >= MIN_PATH_LENGTH;
}

/**
 * Three-point moving average. Pointer input arrives with sub-pixel jitter that
 * a curve fit would happily preserve, so we damp it before fitting. Endpoints
 * are kept exactly where the user put them.
 */
function movingAverage(points: Point[]): Point[] {
  if (points.length < 3) return points;
  const out: Point[] = [points[0]];
  for (let i = 1; i < points.length - 1; i++) {
    const a = points[i - 1];
    const b = points[i];
    const c = points[i + 1];
    out.push({ x: (a.x + b.x + c.x) / 3, y: (a.y + b.y + c.y) / 3 });
  }
  out.push(points[points.length - 1]);
  return out;
}

function perpendicularDistance(p: Point, start: Point, end: Point): number {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const lengthSq = dx * dx + dy * dy;
  if (lengthSq === 0) return distance(p, start);
  const t = ((p.x - start.x) * dx + (p.y - start.y) * dy) / lengthSq;
  return Math.hypot(p.x - (start.x + t * dx), p.y - (start.y + t * dy));
}

/** Ramer–Douglas–Peucker: drops redundant points without changing the shape. */
export function simplify(points: Point[], epsilon: number): Point[] {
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
    const left = simplify(points.slice(0, index + 1), epsilon);
    const right = simplify(points.slice(index), epsilon);
    return [...left.slice(0, -1), ...right];
  }
  return [first, last];
}

/**
 * Cleans up the raw stroke and optionally flips it. Reversing the point order
 * is what makes the "reverse direction" toggle work: <textPath> always runs
 * from the path's start to its end, so a reversed path carries reversed text.
 */
export function preparePoints(points: Point[], reversed: boolean): Point[] {
  if (!isUsablePath(points)) return [];
  const cleaned = simplify(movingAverage(points), 1.4);
  return reversed ? [...cleaned].reverse() : cleaned;
}

/**
 * Fits a Catmull-Rom spline through the points and emits it as cubic Béziers,
 * which is what turns a polyline of samples into an elegant continuous curve.
 * The control points sit a sixth of the neighbouring span away — the standard
 * Catmull-Rom to Bézier conversion, scaled by `tension`.
 */
export function buildPathD(points: Point[], tension = 1): string {
  if (points.length < 2) return '';
  if (points.length === 2) {
    return `M ${round(points[0].x)} ${round(points[0].y)} L ${round(points[1].x)} ${round(points[1].y)}`;
  }

  const last = points.length - 1;
  let d = `M ${round(points[0].x)} ${round(points[0].y)}`;

  for (let i = 0; i < last; i++) {
    const p0 = points[Math.max(i - 1, 0)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(i + 2, last)];

    const c1x = p1.x + ((p2.x - p0.x) / 6) * tension;
    const c1y = p1.y + ((p2.y - p0.y) / 6) * tension;
    const c2x = p2.x - ((p3.x - p1.x) / 6) * tension;
    const c2y = p2.y - ((p3.y - p1.y) / 6) * tension;

    d += ` C ${round(c1x)} ${round(c1y)}, ${round(c2x)} ${round(c2y)}, ${round(p2.x)} ${round(p2.y)}`;
  }

  return d;
}

function round(n: number): number {
  return Math.round(n * 100) / 100;
}
