import { ALIGN_OFFSETS, FONT_OPTIONS } from '../defaults';
import type { PathTextSettings, TextAlign } from '../types';
import { ColorField, Section, SliderField, ToggleField } from './Field';
import { Presets } from './Presets';

const ALIGN_CHOICES: { value: TextAlign; label: string }[] = [
  { value: 'start', label: 'Start' },
  { value: 'middle', label: 'Centre' },
  { value: 'end', label: 'End' },
];

interface ControlsPanelProps {
  settings: PathTextSettings;
  activePresetId: string | null;
  hasPath: boolean;
  statusMessage: string;
  onChange: (patch: Partial<PathTextSettings>) => void;
  onApplyPreset: (settings: Omit<PathTextSettings, 'text'>, id: string) => void;
  onSaveDraft: () => void;
  onLoadDraft: () => void;
}

export function ControlsPanel({
  settings,
  activePresetId,
  hasPath,
  statusMessage,
  onChange,
  onApplyPreset,
  onSaveDraft,
  onLoadDraft,
}: ControlsPanelProps) {
  // Alignment and start position work together, so switching alignment moves
  // the offset to the position that reads as "natural" for that anchor.
  const setAlign = (align: TextAlign) => onChange({ align, startOffset: ALIGN_OFFSETS[align] });

  return (
    <aside className="pt-panel" aria-label="Text and path controls">
      <header className="pt-brand">
        <h1>PathText</h1>
        <p>Draw a line. Let the words follow it.</p>
      </header>

      <div className="pt-panel-scroll">
        <Section title="Text">
          <div className="pt-field">
            <label htmlFor="pt-text">Your text</label>
            <textarea
              id="pt-text"
              className="pt-input"
              rows={2}
              value={settings.text}
              placeholder="Type something…"
              onChange={(event) => onChange({ text: event.target.value })}
            />
            {!settings.text.trim() && <p className="pt-hint">Add text to see it flow along your path.</p>}
          </div>
        </Section>

        <Section title="Typography">
          <div className="pt-field">
            <label htmlFor="pt-font">Font family</label>
            <select
              id="pt-font"
              className="pt-input"
              value={settings.fontFamily}
              onChange={(event) => onChange({ fontFamily: event.target.value })}
            >
              {FONT_OPTIONS.map((font) => (
                <option key={font.value} value={font.value} style={{ fontFamily: font.value }}>
                  {font.label}
                </option>
              ))}
            </select>
          </div>

          <SliderField
            id="pt-size"
            label="Font size"
            unit="px"
            min={10}
            max={140}
            value={settings.fontSize}
            onChange={(fontSize) => onChange({ fontSize })}
          />

          <SliderField
            id="pt-tracking"
            label="Letter spacing"
            unit="px"
            min={-6}
            max={40}
            value={settings.letterSpacing}
            onChange={(letterSpacing) => onChange({ letterSpacing })}
          />

          <ColorField
            id="pt-colour"
            label="Text colour"
            value={settings.textColor}
            onChange={(textColor) => onChange({ textColor })}
          />

          <div className="pt-field">
            <span className="pt-field-label">Style</span>
            <div className="pt-segmented" role="group" aria-label="Font style">
              <button
                type="button"
                aria-pressed={settings.bold}
                onClick={() => onChange({ bold: !settings.bold })}
                style={{ fontWeight: 700 }}
              >
                Bold
              </button>
              <button
                type="button"
                aria-pressed={settings.italic}
                onClick={() => onChange({ italic: !settings.italic })}
                style={{ fontStyle: 'italic' }}
              >
                Italic
              </button>
            </div>
          </div>

          <fieldset className="pt-fieldset">
            <legend>Alignment</legend>
            <div className="pt-segmented">
              {ALIGN_CHOICES.map((choice) => (
                <button
                  key={choice.value}
                  type="button"
                  aria-pressed={settings.align === choice.value}
                  onClick={() => setAlign(choice.value)}
                >
                  {choice.label}
                </button>
              ))}
            </div>
          </fieldset>
        </Section>

        <Section title="Along the path">
          {!hasPath && <p className="pt-hint">Draw a path on the canvas to activate these.</p>}

          <SliderField
            id="pt-offset"
            label="Start position"
            unit="%"
            min={0}
            max={100}
            value={settings.startOffset}
            disabled={!hasPath}
            onChange={(startOffset) => onChange({ startOffset })}
          />

          <SliderField
            id="pt-baseline"
            label="Baseline offset"
            unit="px"
            min={-120}
            max={120}
            value={settings.baselineOffset}
            disabled={!hasPath}
            onChange={(baselineOffset) => onChange({ baselineOffset })}
          />

          <ToggleField
            id="pt-reverse"
            label="Reverse direction"
            hint="Run the text the other way along the line"
            checked={settings.reversed}
            onChange={(reversed) => onChange({ reversed })}
          />

          <ToggleField
            id="pt-repeat"
            label="Repeat text"
            hint="Tile the phrase until it fills the path"
            checked={settings.repeat}
            onChange={(repeat) => onChange({ repeat })}
          />
        </Section>

        <Section title="Background ribbon">
          <ToggleField
            id="pt-ribbon"
            label="Background ribbon"
            hint="A rounded band drawn behind the text"
            checked={settings.ribbon}
            onChange={(ribbon) => onChange({ ribbon })}
          />

          <ColorField
            id="pt-ribbon-colour"
            label="Ribbon colour"
            value={settings.ribbonColor}
            onChange={(ribbonColor) => onChange({ ribbonColor })}
          />

          <SliderField
            id="pt-ribbon-width"
            label="Ribbon width"
            unit="px"
            min={8}
            max={200}
            value={settings.ribbonWidth}
            disabled={!settings.ribbon}
            onChange={(ribbonWidth) => onChange({ ribbonWidth })}
          />

          <SliderField
            id="pt-ribbon-opacity"
            label="Ribbon opacity"
            min={0}
            max={1}
            step={0.05}
            value={settings.ribbonOpacity}
            disabled={!settings.ribbon}
            onChange={(ribbonOpacity) => onChange({ ribbonOpacity })}
          />
        </Section>

        <Section title="Presets">
          <Presets activeId={activePresetId} onApply={onApplyPreset} />
          <p className="pt-hint">Presets restyle the text only — your drawn path stays put.</p>
        </Section>

        <Section title="Draft">
          <div className="pt-button-row">
            <button type="button" className="pt-button" onClick={onSaveDraft}>
              Save draft
            </button>
            <button type="button" className="pt-button" onClick={onLoadDraft}>
              Load draft
            </button>
          </div>
          <p className="pt-status" role="status" aria-live="polite">
            {statusMessage}
          </p>
        </Section>
      </div>
    </aside>
  );
}
