import { useCallback, useEffect, useRef, useState } from 'react';
import { ControlsPanel } from './pathtext/components/ControlsPanel';
import { DrawingCanvas } from './pathtext/components/DrawingCanvas';
import { CANVAS_HEIGHT, CANVAS_WIDTH, DEFAULT_SETTINGS } from './pathtext/defaults';
import type { PathTextSettings, Point } from './pathtext/types';
import { downloadSvg } from './pathtext/utils/exportSvg';
import { hasDraft, loadDraft, saveDraft } from './pathtext/utils/storage';

const MAX_HISTORY = 25;

function App() {
  const svgRef = useRef<SVGSVGElement | null>(null);

  const [settings, setSettings] = useState<PathTextSettings>(DEFAULT_SETTINGS);
  const [points, setPoints] = useState<Point[]>([]);
  /** Previous path states; each entry is one undo step. */
  const [history, setHistory] = useState<Point[][]>([]);
  const [showGuide, setShowGuide] = useState(true);
  const [activePresetId, setActivePresetId] = useState<string | null>(null);
  const [status, setStatus] = useState('');
  const [draftAvailable, setDraftAvailable] = useState(false);

  useEffect(() => {
    setDraftAvailable(hasDraft());
  }, []);

  // Status lines are transient confirmations, not permanent UI.
  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(''), 3200);
    return () => window.clearTimeout(timer);
  }, [status]);

  /** Replaces the current path and records the old one as an undo step. */
  const commitPoints = useCallback(
    (next: Point[]) => {
      setHistory((entries) => [...entries, points].slice(-MAX_HISTORY));
      setPoints(next);
    },
    [points],
  );

  // MVP keeps a single path: a new stroke replaces the previous one.
  const handlePathDrawn = commitPoints;

  const handleUndo = useCallback(() => {
    if (history.length === 0) return;
    setPoints(history[history.length - 1]);
    setHistory(history.slice(0, -1));
  }, [history]);

  const handleClear = useCallback(() => {
    if (points.length === 0) return;
    commitPoints([]);
  }, [points, commitPoints]);

  const handleSettingsChange = useCallback((patch: Partial<PathTextSettings>) => {
    setSettings((current) => ({ ...current, ...patch }));
    setActivePresetId(null);
  }, []);

  const handleApplyPreset = useCallback((preset: Omit<PathTextSettings, 'text'>, id: string) => {
    // Presets never touch `text` or the drawn path.
    setSettings((current) => ({ ...preset, text: current.text }));
    setActivePresetId(id);
  }, []);

  const handleSaveDraft = useCallback(() => {
    const ok = saveDraft(settings, points);
    setDraftAvailable(ok);
    setStatus(ok ? 'Draft saved to this browser.' : 'Could not save — browser storage is unavailable.');
  }, [settings, points]);

  const handleLoadDraft = useCallback(() => {
    const draft = loadDraft();
    if (!draft) {
      setStatus('No saved draft found.');
      return;
    }
    commitPoints(draft.points);
    setSettings(draft.settings);
    setActivePresetId(null);
    setStatus('Draft loaded.');
  }, [commitPoints]);

  const handleDownload = useCallback(() => {
    if (!svgRef.current) return;
    downloadSvg(svgRef.current, CANVAS_WIDTH, CANVAS_HEIGHT);
    setStatus('SVG downloaded.');
  }, []);

  const hasPath = points.length > 0;

  return (
    <div className="pt-app">
      <ControlsPanel
        settings={settings}
        activePresetId={activePresetId}
        hasPath={hasPath}
        statusMessage={status || (draftAvailable ? 'A saved draft is available.' : '')}
        onChange={handleSettingsChange}
        onApplyPreset={handleApplyPreset}
        onSaveDraft={handleSaveDraft}
        onLoadDraft={handleLoadDraft}
      />

      <main className="pt-stage">
        <div className="pt-toolbar">
          <div className="pt-toolbar-group">
            {/* Only shown once the panel stacks below the canvas, so the app
                still identifies itself at the top of narrow screens. */}
            <span className="pt-stage-brand" aria-hidden="true">
              PathText
            </span>
            <button type="button" className="pt-button" onClick={handleUndo} disabled={history.length === 0}>
              Undo last stroke
            </button>
            <button type="button" className="pt-button" onClick={handleClear} disabled={!hasPath}>
              Clear path
            </button>
            <label className="pt-checkbox" htmlFor="pt-guide">
              <input
                id="pt-guide"
                type="checkbox"
                checked={showGuide}
                onChange={(event) => setShowGuide(event.target.checked)}
              />
              Show guide line
            </label>
          </div>

          <button type="button" className="pt-button pt-button-primary" onClick={handleDownload} disabled={!hasPath}>
            Download SVG
          </button>
        </div>

        <DrawingCanvas
          svgRef={svgRef}
          points={points}
          settings={settings}
          showGuide={showGuide}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          onPathDrawn={handlePathDrawn}
        />

        <p className="pt-stage-note">
          The dashed guide is editing-only — it is never written into the exported SVG.
        </p>
      </main>
    </div>
  );
}

export default App;
