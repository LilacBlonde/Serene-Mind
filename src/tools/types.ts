import type { ComponentType, PointerEvent as ReactPointerEvent } from 'react';
import type { Point } from '../utils/geometry';

/** A point in image-pixel space (already converted from screen/client coordinates). */
export interface ToolPointerEvent {
  point: Point;
  pressure: number;
  nativeEvent: ReactPointerEvent<HTMLCanvasElement>;
}

/**
 * Contract every graphics tool implements. Tools are self-contained: they read
 * and write the shared canvas store directly (via `useCanvasStore.getState()`),
 * so registering a new tool is just adding an entry to `src/tools/registry.ts`.
 */
export interface GraphicsTool {
  id: string;
  name: string;
  description: string;
  icon: ComponentType<{ size?: number }>;
  /** Optional panel rendered in the right rail while this tool is active. */
  SettingsPanel?: ComponentType;
  onPointerDown?: (event: ToolPointerEvent) => void;
  onPointerMove?: (event: ToolPointerEvent) => void;
  onPointerUp?: (event: ToolPointerEvent) => void;
  onPointerCancel?: () => void;
  /** Called every repaint so the tool can draw in-progress state (e.g. the path being drawn). */
  drawPreview?: (ctx: CanvasRenderingContext2D) => void;
  /** Called when the user switches away from this tool, to discard any in-progress draft. */
  onDeactivate?: () => void;
}
