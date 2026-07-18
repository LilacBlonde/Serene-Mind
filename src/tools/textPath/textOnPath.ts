import type { TextPathLayer } from '../../store/layers';
import { pathLength, samplePathAtDistance } from '../../utils/geometry';

function buildFont(layer: Pick<TextPathLayer, 'fontFamily' | 'fontSize' | 'bold' | 'italic'>): string {
  const weight = layer.bold ? 'bold' : 'normal';
  const style = layer.italic ? 'italic' : 'normal';
  return `${style} ${weight} ${layer.fontSize}px ${layer.fontFamily}`;
}

function totalTextWidth(ctx: CanvasRenderingContext2D, text: string, letterSpacing: number): number {
  let width = 0;
  for (const char of text) width += ctx.measureText(char).width + letterSpacing;
  return width - (text.length > 0 ? letterSpacing : 0);
}

/** Draws `layer.text` along `layer.points`, one glyph at a time with its own rotation. */
export function drawTextOnPath(ctx: CanvasRenderingContext2D, layer: TextPathLayer): void {
  const { points, text } = layer;
  if (points.length < 2 || text.length === 0) return;

  ctx.save();
  ctx.font = buildFont(layer);
  ctx.fillStyle = layer.color;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';

  const length = pathLength(points);
  const textWidth = totalTextWidth(ctx, text, layer.letterSpacing);

  let startDistance: number;
  if (layer.align === 'center') startDistance = (length - textWidth) / 2;
  else if (layer.align === 'end') startDistance = length - textWidth;
  else startDistance = 0;

  const chars = layer.flip ? [...text].reverse() : [...text];
  let cursor = startDistance;

  for (const char of chars) {
    const glyphWidth = ctx.measureText(char).width;
    const centerDistance = cursor + glyphWidth / 2;
    const sample = samplePathAtDistance(points, centerDistance);

    if (sample) {
      const angle = layer.flip ? sample.angle + Math.PI : sample.angle;
      const normalAngle = sample.angle + Math.PI / 2;
      const ox = Math.cos(normalAngle) * layer.offset;
      const oy = Math.sin(normalAngle) * layer.offset;

      ctx.save();
      ctx.translate(sample.point.x + ox, sample.point.y + oy);
      ctx.rotate(angle);
      ctx.fillText(char, -glyphWidth / 2, 0);
      ctx.restore();
    }

    cursor += glyphWidth + layer.letterSpacing;
  }

  ctx.restore();
}

/** Draws the raw freehand guide path (used while drawing / when a layer is selected). */
export function drawGuidePath(
  ctx: CanvasRenderingContext2D,
  points: { x: number; y: number }[],
  options: { color?: string; dashed?: boolean } = {},
): void {
  if (points.length < 2) return;
  ctx.save();
  ctx.strokeStyle = options.color ?? 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (options.dashed) ctx.setLineDash([6, 6]);
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i].x, points[i].y);
  ctx.stroke();
  ctx.restore();
}
