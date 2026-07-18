import { useCanvasStore } from '../store/useCanvasStore';
import { getToolById } from '../tools/registry';
import { LayerList } from './LayerList';

export function RightRail() {
  const activeToolId = useCanvasStore((s) => s.activeToolId);
  const tool = getToolById(activeToolId);
  const SettingsPanel = tool?.SettingsPanel;

  return (
    <aside className="right-rail">
      <div className="rail-section">
        <div className="rail-title">{tool?.name ?? 'Settings'}</div>
        {SettingsPanel ? <SettingsPanel /> : <p className="panel-empty">Select a tool to see its options.</p>}
      </div>

      <div className="rail-section">
        <div className="rail-title">Layers</div>
        <LayerList />
      </div>
    </aside>
  );
}
