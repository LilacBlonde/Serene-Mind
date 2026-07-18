import type { GraphicsTool, ToolPointerEvent } from '../types';
import type { Point } from '../../utils/geometry';
import { distanceBetween, pathLength, simplifyPath } from '../../utils/geometry';
import { useCanvasStore, newLayerId } from '../../store/useCanvasStore';
import { DEFAULT_TEXT_PATH_STYLE } from '../../store/layers';
import { drawGuidePath } from './textOnPath';
import { TextPathIcon } from './icon';
import { TextPathSettingsPanel } from './TextPathSettingsPanel';

interface TextPathDraft {
  points: Point[];
}

const MIN_POINT_SPACING = 3;
const SIMPLIFY_EPSILON = 1.5;
const MIN_PATH_LENGTH = 20;

function getDraft(): TextPathDraft | null {
  const draft = useCanvasStore.getState().toolDraft;
  return draft && typeof draft === 'object' && 'points' in draft ? (draft as TextPathDraft) : null;
}

export const textPathTool: GraphicsTool = {
  id: 'text-path',
  name: 'Text on Path',
  description: 'Draw a freehand line on the image, then type text that flows along it.',
  icon: TextPathIcon,
  SettingsPanel: TextPathSettingsPanel,

  onPointerDown({ point }: ToolPointerEvent) {
    useCanvasStore.getState().selectLayer(null);
    useCanvasStore.getState().setToolDraft({ points: [point] } satisfies TextPathDraft);
  },

  onPointerMove({ point }: ToolPointerEvent) {
    const draft = getDraft();
    if (!draft) return;
    const last = draft.points[draft.points.length - 1];
    if (last && distanceBetween(last, point) < MIN_POINT_SPACING) return;
    useCanvasStore.getState().setToolDraft({ points: [...draft.points, point] } satisfies TextPathDraft);
  },

  onPointerUp() {
    const draft = getDraft();
    if (!draft) return;

    const simplified = simplifyPath(draft.points, SIMPLIFY_EPSILON);
    if (simplified.length < 2 || pathLength(simplified) < MIN_PATH_LENGTH) {
      useCanvasStore.getState().setToolDraft(null);
      return;
    }

    useCanvasStore.getState().addLayer({
      id: newLayerId(),
      type: 'text-path',
      points: simplified,
      ...DEFAULT_TEXT_PATH_STYLE,
    });
  },

  onPointerCancel() {
    useCanvasStore.getState().setToolDraft(null);
  },

  onDeactivate() {
    useCanvasStore.getState().setToolDraft(null);
  },

  drawPreview(ctx: CanvasRenderingContext2D) {
    const draft = getDraft();
    if (!draft) return;
    drawGuidePath(ctx, draft.points, { color: 'rgba(192, 132, 252, 0.9)' });
  },
};
