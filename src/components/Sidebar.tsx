import { useCanvasStore } from '../store/useCanvasStore';
import { TOOLS } from '../tools/registry';

export function Sidebar() {
  const activeToolId = useCanvasStore((s) => s.activeToolId);
  const setActiveTool = useCanvasStore((s) => s.setActiveTool);

  return (
    <nav className="sidebar">
      <div className="sidebar-label">Tools</div>
      <ul className="tool-list">
        {TOOLS.map((tool) => {
          const Icon = tool.icon;
          const isActive = tool.id === activeToolId;
          return (
            <li key={tool.id}>
              <button
                type="button"
                className={`tool-btn ${isActive ? 'active' : ''}`}
                title={tool.description}
                onClick={() => setActiveTool(tool.id)}
              >
                <Icon />
                <span>{tool.name}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="sidebar-hint">More tools coming soon — new tools register themselves here automatically.</p>
    </nav>
  );
}
