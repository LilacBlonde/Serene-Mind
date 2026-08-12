import { useCallback, useRef, useState } from 'react';
import type { PathTextSettings, Point } from '../types';
import { useArtworkPath } from '../useArtworkPath';
import { isUsablePath } from '../utils/path';
import { SVGPreview } from './SVGPreview';

/** Ignore pointer samples closer than this (in user units) to the previous one. */
const MIN_SAMPLE_DISTANCE = 2.5;

interface DrawingCanvasProps {
  svgRef: React.RefObject<SVGSVGElement | null>;
  points: Point[];
  settings: PathTextSettings;
  showGuide: boolean;
  width: number;
  height: number;
  onPathDrawn: (points: Point[]) => void;
}

export function DrawingCanvas({
  svgRef,
  points,
  settings,
  showGuide,
  width,
  height,
  onPathDrawn,
}: DrawingCanvasProps) {
  // The in-progress stroke lives in a ref so that pointer samples arriving
  // faster than React re-renders are never dropped; state only mirrors it so
  // the preview redraws.
  const strokeRef = useRef<Point[] | null>(null);
  const [stroke, setStroke] = useState<Point[] | null>(null);
  const pointerId = useRef<number | null>(null);

  // While a stroke is in progress the preview follows the live points, so the
  // text re-flows under the cursor instead of appearing only on release.
  const activePoints = stroke ?? points;
  const { d } = useArtworkPath(activePoints, settings.reversed);

  const toUserSpace = useCallback(
    (event: React.PointerEvent<SVGSVGElement>): Point => {
      const svg = svgRef.current;
      if (!svg) return { x: 0, y: 0 };

      // Screen -> user space via the CTM, which stays correct under any CSS
      // scaling of the <svg>. The bounding-rect maths is the fallback.
      const ctm = svg.getScreenCTM();
      if (ctm) {
        const mapped = new DOMPoint(event.clientX, event.clientY).matrixTransform(ctm.inverse());
        return clamp(mapped.x, mapped.y, width, height);
      }
      const rect = svg.getBoundingClientRect();
      return clamp(
        ((event.clientX - rect.left) / rect.width) * width,
        ((event.clientY - rect.top) / rect.height) * height,
        width,
        height,
      );
    },
    [svgRef, width, height],
  );

  const handlePointerDown = (event: React.PointerEvent<SVGSVGElement>) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    event.preventDefault();
    pointerId.current = event.pointerId;
    // Capture keeps the stroke alive if the pointer leaves the canvas, but it
    // throws for pointers the browser no longer considers active.
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Drawing still works without capture; just don't break the stroke.
    }
    strokeRef.current = [toUserSpace(event)];
    setStroke(strokeRef.current);
  };

  const handlePointerMove = (event: React.PointerEvent<SVGSVGElement>) => {
    const current = strokeRef.current;
    if (pointerId.current !== event.pointerId || !current) return;
    const next = toUserSpace(event);
    const previous = current[current.length - 1];
    if (Math.hypot(next.x - previous.x, next.y - previous.y) < MIN_SAMPLE_DISTANCE) return;
    strokeRef.current = [...current, next];
    setStroke(strokeRef.current);
  };

  const finishStroke = (event: React.PointerEvent<SVGSVGElement>) => {
    if (pointerId.current !== event.pointerId) return;
    pointerId.current = null;
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Already released by the browser.
    }
    const finished = strokeRef.current;
    strokeRef.current = null;
    setStroke(null);
    // A tap or a stray click leaves the existing path untouched.
    if (finished && isUsablePath(finished)) onPathDrawn(finished);
  };

  const isDrawing = stroke !== null;
  const hasPath = points.length > 0 || isDrawing;
  const hasText = settings.text.trim().length > 0;

  return (
    <div className="pt-canvas-frame">
      <svg
        ref={svgRef}
        className="pt-canvas"
        viewBox={`0 0 ${width} ${height}`}
        xmlns="http://www.w3.org/2000/svg"
        role="application"
        aria-label="Drawing canvas. Press and drag to draw a path for your text to follow."
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishStroke}
        onPointerCancel={finishStroke}
      >
        <SVGPreview points={activePoints} settings={settings} width={width} height={height} />

        {/* Everything below is editing chrome; GUIDE_ATTRIBUTE strips it on export. */}
        <g data-pathtext-guide="true">
          {showGuide && d && (
            <path
              d={d}
              fill="none"
              stroke="#111111"
              strokeOpacity={0.35}
              strokeWidth={1.5}
              strokeDasharray="7 7"
              strokeLinecap="round"
            />
          )}

          {!hasPath && (
            <g className="pt-empty">
              <path
                d={hintCurve(width, height)}
                fill="none"
                stroke="#111111"
                strokeOpacity={0.14}
                strokeWidth={2}
                strokeDasharray="10 12"
                strokeLinecap="round"
              />
              <text
                x={width / 2}
                y={height / 2 + 96}
                textAnchor="middle"
                fontFamily="Georgia, serif"
                fontSize={26}
                fill="#111111"
                fillOpacity={0.72}
              >
                Draw a path
              </text>
              <text
                x={width / 2}
                y={height / 2 + 132}
                textAnchor="middle"
                fontFamily="system-ui, sans-serif"
                fontSize={17}
                fill="#111111"
                fillOpacity={0.42}
              >
                Press and drag anywhere on the canvas — mouse, finger or stylus.
              </text>
            </g>
          )}

          {hasPath && !hasText && !isDrawing && (
            <text
              x={width / 2}
              y={height - 56}
              textAnchor="middle"
              fontFamily="system-ui, sans-serif"
              fontSize={17}
              fill="#111111"
              fillOpacity={0.42}
            >
              Add some text in the panel to see it follow this path.
            </text>
          )}
        </g>
      </svg>
    </div>
  );
}

function clamp(x: number, y: number, width: number, height: number): Point {
  return {
    x: Math.min(Math.max(x, 0), width),
    y: Math.min(Math.max(y, 0), height),
  };
}

/** Decorative arc shown before the user draws anything. */
function hintCurve(width: number, height: number): string {
  const y = height / 2;
  return `M ${width * 0.18} ${y + 40} C ${width * 0.34} ${y - 90}, ${width * 0.66} ${y + 90}, ${width * 0.82} ${y - 40}`;
}
