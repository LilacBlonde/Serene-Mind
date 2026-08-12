import { useMemo } from 'react';
import type { PathTextSettings, Point } from '../types';
import { useArtworkPath } from '../useArtworkPath';
import { buildTextContent } from '../utils/text';

/** Referenced by <textPath href>; also the id that survives into the export. */
const CURVE_ID = 'pathtext-curve';

interface SVGPreviewProps {
  points: Point[];
  settings: PathTextSettings;
  width: number;
  height: number;
}

/**
 * The finished artwork: optional ribbon, then the text bound to the same curve.
 * Everything is styled with presentation attributes rather than CSS classes so
 * the serialised copy renders identically outside the app.
 */
export function SVGPreview({ points, settings, width, height }: SVGPreviewProps) {
  const { d, length } = useArtworkPath(points, settings.reversed);
  const content = useMemo(() => buildTextContent(settings, length), [settings, length]);

  // A glyph's baseline sits on the path, so the text hangs below the curve.
  // Pushing it down by ~0.35em centres the cap-height band on the line; the
  // user's offset then moves it from there (positive lifts it above).
  const dy = settings.fontSize * 0.35 - settings.baselineOffset;

  return (
    <g>
      <rect x={0} y={0} width={width} height={height} fill="#FFFFFF" />

      {d && (
        <>
          <defs>
            <path id={CURVE_ID} d={d} fill="none" />
          </defs>

          {settings.ribbon && (
            <path
              d={d}
              fill="none"
              stroke={settings.ribbonColor}
              strokeOpacity={settings.ribbonOpacity}
              strokeWidth={settings.ribbonWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {content && (
            <text
              dy={dy}
              fill={settings.textColor}
              fontFamily={settings.fontFamily}
              fontSize={settings.fontSize}
              fontWeight={settings.bold ? 700 : 400}
              fontStyle={settings.italic ? 'italic' : 'normal'}
              letterSpacing={settings.letterSpacing}
              textAnchor={settings.align}
              xmlSpace="preserve"
            >
              <textPath href={`#${CURVE_ID}`} startOffset={`${settings.startOffset}%`}>
                {content}
              </textPath>
            </text>
          )}
        </>
      )}
    </g>
  );
}
