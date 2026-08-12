export interface Point {
  x: number;
  y: number;
}

/** Maps directly onto the SVG `text-anchor` values. */
export type TextAlign = 'start' | 'middle' | 'end';

export interface PathTextSettings {
  text: string;
  fontFamily: string;
  fontSize: number;
  bold: boolean;
  italic: boolean;
  letterSpacing: number;
  textColor: string;
  align: TextAlign;
  /** Where the text starts along the path, as a percentage of path length. */
  startOffset: number;
  /** Perpendicular nudge in px. Positive lifts the text above the path. */
  baselineOffset: number;
  reversed: boolean;
  repeat: boolean;
  ribbon: boolean;
  ribbonColor: string;
  ribbonOpacity: number;
  ribbonWidth: number;
}

export interface Draft {
  version: 1;
  savedAt: string;
  settings: PathTextSettings;
  points: Point[];
}
