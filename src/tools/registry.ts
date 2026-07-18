import type { GraphicsTool } from './types';
import { textPathTool } from './textPath';

/**
 * Every available graphics tool, in sidebar order.
 *
 * To add a new tool: create a folder under `src/tools/<name>` exporting a
 * `GraphicsTool` (see `src/tools/types.ts` and `src/tools/textPath` for a
 * reference implementation), then list it here.
 */
export const TOOLS: GraphicsTool[] = [textPathTool];

export function getToolById(id: string): GraphicsTool | undefined {
  return TOOLS.find((tool) => tool.id === id);
}
