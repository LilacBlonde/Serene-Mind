import { useCanvasStore } from '../../store/useCanvasStore';
import type { TextPathLayer } from '../../store/layers';

const FONT_OPTIONS = [
  { label: 'Poppins', value: 'Poppins, "Segoe UI", sans-serif' },
  { label: 'Georgia', value: 'Georgia, "Times New Roman", serif' },
  { label: 'Courier', value: '"Courier New", monospace' },
  { label: 'Impact', value: 'Impact, "Arial Narrow", sans-serif' },
  { label: 'Comic Sans', value: '"Comic Sans MS", "Comic Sans", cursive' },
  { label: 'Verdana', value: 'Verdana, Geneva, sans-serif' },
];

export function TextPathSettingsPanel() {
  const selectedLayerId = useCanvasStore((s) => s.selectedLayerId);
  const layers = useCanvasStore((s) => s.layers);
  const updateLayer = useCanvasStore((s) => s.updateLayer);
  const deleteLayer = useCanvasStore((s) => s.deleteLayer);
  const selectLayer = useCanvasStore((s) => s.selectLayer);
  const image = useCanvasStore((s) => s.image);

  const layer = layers.find((l): l is TextPathLayer => l.id === selectedLayerId);

  if (!layer) {
    return (
      <div className="panel-empty">
        {image ? (
          <p>Drag anywhere on the image to draw a freehand path. Release to add editable text along it.</p>
        ) : (
          <p>Upload an image to get started.</p>
        )}
      </div>
    );
  }

  const patch = (p: Partial<TextPathLayer>) => updateLayer(layer.id, p);

  return (
    <div className="panel-form">
      <label className="field">
        <span>Text</span>
        <textarea
          value={layer.text}
          rows={2}
          onChange={(e) => patch({ text: e.target.value })}
          placeholder="Type your text…"
        />
      </label>

      <label className="field">
        <span>Font</span>
        <select value={layer.fontFamily} onChange={(e) => patch({ fontFamily: e.target.value })}>
          {FONT_OPTIONS.map((f) => (
            <option key={f.value} value={f.value}>
              {f.label}
            </option>
          ))}
        </select>
      </label>

      <div className="field-row">
        <label className="field">
          <span>Size {layer.fontSize}px</span>
          <input
            type="range"
            min={12}
            max={140}
            value={layer.fontSize}
            onChange={(e) => patch({ fontSize: Number(e.target.value) })}
          />
        </label>
        <label className="field field-color">
          <span>Color</span>
          <input type="color" value={layer.color} onChange={(e) => patch({ color: e.target.value })} />
        </label>
      </div>

      <div className="field-row">
        <button
          type="button"
          className={`toggle-btn ${layer.bold ? 'active' : ''}`}
          onClick={() => patch({ bold: !layer.bold })}
        >
          Bold
        </button>
        <button
          type="button"
          className={`toggle-btn ${layer.italic ? 'active' : ''}`}
          onClick={() => patch({ italic: !layer.italic })}
        >
          Italic
        </button>
        <button
          type="button"
          className={`toggle-btn ${layer.flip ? 'active' : ''}`}
          onClick={() => patch({ flip: !layer.flip })}
        >
          Flip
        </button>
      </div>

      <label className="field">
        <span>Letter spacing {layer.letterSpacing}px</span>
        <input
          type="range"
          min={-4}
          max={40}
          value={layer.letterSpacing}
          onChange={(e) => patch({ letterSpacing: Number(e.target.value) })}
        />
      </label>

      <label className="field">
        <span>Offset from path {layer.offset}px</span>
        <input
          type="range"
          min={-80}
          max={80}
          value={layer.offset}
          onChange={(e) => patch({ offset: Number(e.target.value) })}
        />
      </label>

      <label className="field">
        <span>Align along path</span>
        <select
          value={layer.align}
          onChange={(e) => patch({ align: e.target.value as TextPathLayer['align'] })}
        >
          <option value="start">Start</option>
          <option value="center">Center</option>
          <option value="end">End</option>
        </select>
      </label>

      <div className="field-row">
        <button type="button" className="danger-btn" onClick={() => deleteLayer(layer.id)}>
          Delete path
        </button>
        <button type="button" className="ghost-btn" onClick={() => selectLayer(null)}>
          Deselect
        </button>
      </div>
    </div>
  );
}
