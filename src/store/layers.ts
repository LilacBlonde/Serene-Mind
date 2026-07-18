import type { Point } from '../utils/geometry';

export interface TextPathStyle {
  text: string;
  fontFamily: string;
  fontSize: number;
  color: string;
  bold: boolean;
  italic: boolean;
  letterSpacing: number;
  /** Perpendicular offset from the drawn path, in pixels. Positive = above. */
  offset: number;
  align: 'start' | 'center' | 'end';
  flip: boolean;
}

export interface TextPathLayer extends TextPathStyle {
  id: string;
  type: 'text-path';
  points: Point[];
}

/** Discriminated union so future tools (shapes, stickers, ...) can add their own layer kinds. */
export type CanvasLayer = TextPathLayer;

export const DEFAULT_TEXT_PATH_STYLE: TextPathStyle = {
  text: 'Your text here',
  fontFamily: 'Poppins, "Segoe UI", sans-serif',
  fontSize: 42,
  color: '#ffffff',
  bold: false,
  italic: false,
  letterSpacing: 0,
  offset: 0,
  align: 'center',
  flip: false,
};
