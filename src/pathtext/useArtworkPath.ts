import { useMemo } from 'react';
import type { Point } from './types';
import { buildPathD, polylineLength, preparePoints } from './utils/path';

export interface ArtworkPath {
  /** SVG path data for the smoothed curve, or '' when there is no usable path. */
  d: string;
  /** Approximate arc length, used to decide how often repeated text fits. */
  length: number;
}

/** Smooths the raw stroke once and shares the result across preview + guide. */
export function useArtworkPath(points: Point[], reversed: boolean): ArtworkPath {
  return useMemo(() => {
    const prepared = preparePoints(points, reversed);
    return { d: buildPathD(prepared), length: polylineLength(prepared) };
  }, [points, reversed]);
}
