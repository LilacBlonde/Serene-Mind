import type { ReactNode } from 'react';

interface SliderFieldProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  disabled?: boolean;
  onChange: (value: number) => void;
}

export function SliderField({ id, label, value, min, max, step = 1, unit = '', disabled, onChange }: SliderFieldProps) {
  return (
    <div className={`pt-field${disabled ? ' is-disabled' : ''}`}>
      <div className="pt-field-head">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id}>
          {value}
          {unit}
        </output>
      </div>
      <input
        id={id}
        type="range"
        className="pt-range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}

interface ToggleFieldProps {
  id: string;
  label: string;
  checked: boolean;
  hint?: string;
  onChange: (checked: boolean) => void;
}

export function ToggleField({ id, label, checked, hint, onChange }: ToggleFieldProps) {
  return (
    <div className="pt-toggle">
      <span className="pt-toggle-text">
        <label htmlFor={id}>{label}</label>
        {hint && <small>{hint}</small>}
      </span>
      <input
        id={id}
        type="checkbox"
        className="pt-switch"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
    </div>
  );
}

interface ColorFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export function ColorField({ id, label, value, onChange }: ColorFieldProps) {
  return (
    <div className="pt-field pt-color">
      <label htmlFor={id}>{label}</label>
      <span className="pt-color-control">
        <input id={id} type="color" value={value} onChange={(event) => onChange(event.target.value)} />
        <code>{value.toUpperCase()}</code>
      </span>
    </div>
  );
}

interface SectionProps {
  title: string;
  children: ReactNode;
}

export function Section({ title, children }: SectionProps) {
  return (
    <section className="pt-section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
