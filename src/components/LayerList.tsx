import { useCanvasStore } from '../store/useCanvasStore';
import { TrashIcon } from './icons';

export function LayerList() {
  const layers = useCanvasStore((s) => s.layers);
  const selectedLayerId = useCanvasStore((s) => s.selectedLayerId);
  const selectLayer = useCanvasStore((s) => s.selectLayer);
  const deleteLayer = useCanvasStore((s) => s.deleteLayer);

  if (layers.length === 0) {
    return <p className="layer-list-empty">No paths yet.</p>;
  }

  return (
    <ul className="layer-list">
      {layers.map((layer, i) => (
        <li key={layer.id} className={layer.id === selectedLayerId ? 'active' : ''}>
          <button type="button" className="layer-row" onClick={() => selectLayer(layer.id)}>
            <span className="layer-index">{i + 1}</span>
            <span className="layer-name">{layer.text || 'Empty text'}</span>
          </button>
          <button
            type="button"
            className="layer-delete"
            aria-label="Delete layer"
            onClick={() => deleteLayer(layer.id)}
          >
            <TrashIcon />
          </button>
        </li>
      ))}
    </ul>
  );
}
