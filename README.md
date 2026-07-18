# Graphics Studio

A browser-based app for drawing on images with pluggable graphics tools.

Upload an image, pick a tool from the left rail, and draw. Every tool's
options and layers show up in the right rail. Export the result as a PNG.

## Tools

- **Text on Path** — draw a freehand line anywhere on the image, then type
  text that flows along the curve you drew. Adjust font, size, color,
  bold/italic, letter spacing, offset from the path, alignment, and
  direction from the settings panel. Multiple text paths can be layered on
  one image, reordered by adding new ones, and deleted individually.

## Adding a new tool

Tools are self-contained plugins registered in `src/tools/registry.ts`.
Each tool implements the `GraphicsTool` interface (`src/tools/types.ts`):

```
src/tools/<your-tool>/
  index.ts               # GraphicsTool object: pointer handlers + preview
  <YourTool>SettingsPanel.tsx  # optional right-rail settings UI
  icon.tsx                # sidebar icon
```

A tool reads/writes shared canvas state directly via
`useCanvasStore.getState()` (see `src/store/useCanvasStore.ts`) — no wiring
needed beyond adding the tool to the `TOOLS` array in
`src/tools/registry.ts`. Look at `src/tools/textPath` for a full reference
implementation, including freehand path capture, path simplification, and
rendering text along an arbitrary polyline (`src/tools/textPath/textOnPath.ts`).

## Development

```
npm install
npm run dev      # start dev server
npm run build    # typecheck + production build
npm run lint     # oxlint
```
