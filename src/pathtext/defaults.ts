import type { PathTextSettings } from './types';

/**
 * The artwork lives in a fixed user-space coordinate system. The <svg> element
 * scales to its container, so every stored point stays resolution independent.
 */
export const CANVAS_WIDTH = 1200;
export const CANVAS_HEIGHT = 780;

export interface FontOption {
  label: string;
  value: string;
}

/** System-safe stacks only — nothing here needs a webfont to render. */
export const FONT_OPTIONS: FontOption[] = [
  { label: 'Arial', value: 'Arial, Helvetica, sans-serif' },
  { label: 'Helvetica', value: 'Helvetica, Arial, sans-serif' },
  { label: 'Georgia', value: 'Georgia, "Times New Roman", serif' },
  { label: 'Times New Roman', value: '"Times New Roman", Times, serif' },
  { label: 'Courier New', value: '"Courier New", Courier, monospace' },
  { label: 'Cursive', value: '"Segoe Script", "Brush Script MT", cursive' },
];

export const DEFAULT_TEXT = 'NEW COLOUR DROP';

export const DEFAULT_SETTINGS: PathTextSettings = {
  text: DEFAULT_TEXT,
  fontFamily: FONT_OPTIONS[2].value,
  fontSize: 46,
  bold: false,
  italic: false,
  letterSpacing: 6,
  textColor: '#111111',
  align: 'middle',
  startOffset: 50,
  baselineOffset: 0,
  reversed: false,
  repeat: false,
  ribbon: false,
  ribbonColor: '#C2410C',
  ribbonOpacity: 1,
  ribbonWidth: 64,
};

/** Natural start position for each alignment, applied when alignment changes. */
export const ALIGN_OFFSETS: Record<PathTextSettings['align'], number> = {
  start: 0,
  middle: 50,
  end: 100,
};
