# PathText

A browser-based tool for typesetting text along a freehand path. Draw a line
with a mouse, trackpad, finger or stylus, type your words, and the text flows
along the curve in real time. Export the result as an SVG.

```
npm install
npm run dev
```

Then open the printed local URL (Vite defaults to http://localhost:5173).

## What it does

- **Draw** one freehand path on a white canvas. The raw pointer samples are
  damped, simplified, and refitted as a Catmull-Rom spline so the line reads as
  a smooth curve rather than a jagged trace. Undo and Clear are both available.
- **Typeset** the text along that path with `<textPath>`: font family, size,
  colour, bold, italic, letter spacing, alignment, start position, baseline
  offset, reverse direction, and a repeat mode that tiles the phrase until it
  covers the path.
- **Ribbon** — an optional thick rounded stroke on the same path, drawn behind
  the text, with its own colour, width and opacity.
- **Presets** — Editorial Wave, Bold Sale Ribbon, Minimal Arc, Handwritten Loop
  and Circular Stamp. Presets restyle the text only; the drawn path is never
  replaced.
- **Export** the artwork as a standalone SVG (the dashed editing guide is
  stripped), and save/load a draft — settings and path points — to
  `localStorage`.

## Where the code lives

```
src/App.tsx                             app shell, path + undo history, drafts, export
src/pathtext/
  types.ts                              PathTextSettings, Point, Draft
  defaults.ts                           canvas size, font stacks, default settings
  presets.ts                            the five presets
  useArtworkPath.ts                     smooths the stroke once, shared by preview + guide
  styles.css                            the whole stylesheet
  components/
    DrawingCanvas.tsx                   the <svg>, pointer capture, guide + empty states
    SVGPreview.tsx                      the artwork: ribbon + text on path
    ControlsPanel.tsx                   left panel
    Presets.tsx                         preset buttons
    Field.tsx                           labelled slider / toggle / colour primitives
  utils/
    path.ts                             smoothing, RDP simplification, Bézier path data
    text.ts                             text measurement and repeat tiling
    storage.ts                          localStorage draft read/write
    exportSvg.ts                        clone → strip guides → serialise → download
```

The text-on-path rendering itself is `src/pathtext/components/SVGPreview.tsx`:
it puts the curve in `<defs>` as `#pathtext-curve`, strokes the optional ribbon
from the same path data, then binds the text with
`<text><textPath href="#pathtext-curve" startOffset="…">`. Everything is set
with presentation attributes rather than CSS classes, so the serialised copy
renders identically outside the app.

## Development

```
npm run dev      # start dev server
npm run build    # typecheck + production build
npm run lint     # oxlint
```

## Also in this repo

`src/components`, `src/store`, `src/tools` and `src/utils` hold an earlier
canvas-based Graphics Studio prototype. They are kept for reference and are not
mounted by the current entry point.
