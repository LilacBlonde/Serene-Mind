import type { PathTextSettings } from '../types';

const REPEAT_SEPARATOR = '  •  ';
const MAX_REPEATS = 120;

let measureContext: CanvasRenderingContext2D | null = null;

function getMeasureContext(): CanvasRenderingContext2D | null {
  if (measureContext) return measureContext;
  if (typeof document === 'undefined') return null;
  measureContext = document.createElement('canvas').getContext('2d');
  return measureContext;
}

/** CSS shorthand the 2D canvas understands, mirroring the SVG text styling. */
export function cssFontString(settings: PathTextSettings): string {
  const style = settings.italic ? 'italic ' : '';
  const weight = settings.bold ? '700 ' : '400 ';
  return `${style}${weight}${settings.fontSize}px ${settings.fontFamily}`;
}

/**
 * Approximate advance width of a run of text. Canvas measurement ignores
 * letter-spacing, so it is added back manually — one gap per character, the
 * same way SVG lays out `letter-spacing`.
 */
export function measureTextWidth(text: string, settings: PathTextSettings): number {
  if (!text) return 0;
  const ctx = getMeasureContext();
  let base = text.length * settings.fontSize * 0.55;
  if (ctx) {
    ctx.font = cssFontString(settings);
    base = ctx.measureText(text).width;
  }
  return base + settings.letterSpacing * text.length;
}

/**
 * Builds the string handed to <textPath>. When repeat is on, the phrase is
 * duplicated until it comfortably covers the path; anything that overruns the
 * path end is simply not rendered by the SVG engine, so overshooting is safe.
 */
export function buildTextContent(settings: PathTextSettings, pathLength: number): string {
  const text = settings.text.trim();
  if (!text) return '';
  if (!settings.repeat || pathLength <= 0) return text;

  const unit = measureTextWidth(text, settings);
  const separator = measureTextWidth(REPEAT_SEPARATOR, settings);
  if (unit <= 0) return text;

  const copies = Math.min(MAX_REPEATS, Math.max(1, Math.ceil((pathLength * 1.15 + separator) / (unit + separator))));
  return Array.from({ length: copies }, () => text).join(REPEAT_SEPARATOR);
}
