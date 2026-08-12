import { PRESETS } from '../presets';
import type { PathTextSettings } from '../types';

interface PresetsProps {
  activeId: string | null;
  onApply: (settings: Omit<PathTextSettings, 'text'>, id: string) => void;
}

export function Presets({ activeId, onApply }: PresetsProps) {
  return (
    <div className="pt-presets" role="group" aria-label="Style presets">
      {PRESETS.map((preset) => (
        <button
          key={preset.id}
          type="button"
          className="pt-preset"
          aria-pressed={activeId === preset.id}
          onClick={() => onApply(preset.settings, preset.id)}
        >
          <span className="pt-preset-name">{preset.name}</span>
          <span className="pt-preset-desc">{preset.description}</span>
        </button>
      ))}
    </div>
  );
}
