import { FONT_OPTIONS } from './defaults';
import type { PathTextSettings } from './types';

export interface Preset {
  id: string;
  name: string;
  description: string;
  /** Presets change styling only — the drawn path is never touched. */
  settings: Omit<PathTextSettings, 'text'>;
}

const HELVETICA = FONT_OPTIONS[1].value;
const GEORGIA = FONT_OPTIONS[2].value;
const TIMES = FONT_OPTIONS[3].value;
const CURSIVE = FONT_OPTIONS[5].value;

export const PRESETS: Preset[] = [
  {
    id: 'editorial-wave',
    name: 'Editorial Wave',
    description: 'Serif, airy tracking, no ribbon',
    settings: {
      fontFamily: GEORGIA,
      fontSize: 52,
      bold: false,
      italic: false,
      letterSpacing: 8,
      textColor: '#111111',
      align: 'middle',
      startOffset: 50,
      baselineOffset: 6,
      reversed: false,
      repeat: false,
      ribbon: false,
      ribbonColor: '#C2410C',
      ribbonOpacity: 1,
      ribbonWidth: 64,
    },
  },
  {
    id: 'bold-sale-ribbon',
    name: 'Bold Sale Ribbon',
    description: 'Heavy white type on a burnt-orange band',
    settings: {
      fontFamily: HELVETICA,
      fontSize: 38,
      bold: true,
      italic: false,
      letterSpacing: 5,
      textColor: '#FFFFFF',
      align: 'middle',
      startOffset: 50,
      baselineOffset: 0,
      reversed: false,
      repeat: true,
      ribbon: true,
      ribbonColor: '#C2410C',
      ribbonOpacity: 1,
      ribbonWidth: 72,
    },
  },
  {
    id: 'minimal-arc',
    name: 'Minimal Arc',
    description: 'Small, wide-tracked, quietly centred',
    settings: {
      fontFamily: HELVETICA,
      fontSize: 26,
      bold: false,
      italic: false,
      letterSpacing: 16,
      textColor: '#111111',
      align: 'middle',
      startOffset: 50,
      baselineOffset: 10,
      reversed: false,
      repeat: false,
      ribbon: false,
      ribbonColor: '#C2410C',
      ribbonOpacity: 1,
      ribbonWidth: 48,
    },
  },
  {
    id: 'handwritten-loop',
    name: 'Handwritten Loop',
    description: 'Large cursive italic riding the curve',
    settings: {
      fontFamily: CURSIVE,
      fontSize: 64,
      bold: false,
      italic: true,
      letterSpacing: 0,
      textColor: '#1A1A1A',
      align: 'start',
      startOffset: 4,
      baselineOffset: 4,
      reversed: false,
      repeat: false,
      ribbon: false,
      ribbonColor: '#C2410C',
      ribbonOpacity: 1,
      ribbonWidth: 56,
    },
  },
  {
    id: 'circular-stamp',
    name: 'Circular Stamp',
    description: 'Repeating small caps for loops and rings',
    settings: {
      fontFamily: TIMES,
      fontSize: 24,
      bold: false,
      italic: false,
      letterSpacing: 12,
      textColor: '#111111',
      align: 'start',
      startOffset: 0,
      baselineOffset: 0,
      reversed: false,
      repeat: true,
      ribbon: false,
      ribbonColor: '#EDE9E3',
      ribbonOpacity: 1,
      ribbonWidth: 44,
    },
  },
];
