import type { JourneySceneOptions } from '../catalog';
import styles from './StudioControls.module.css';

export type StudioControlValues = Pick<JourneySceneOptions, 'speed' | 'density' | 'orbitScale'>;

export interface StudioControlsProps {
  values: StudioControlValues;
  onChange: (key: keyof StudioControlValues, value: number) => void;
  onReset: () => void;
}

const CONTROL_DEFINITIONS: readonly {
  key: keyof StudioControlValues;
  label: string;
  description: string;
  min: number;
  max: number;
  step: number;
  suffix: string;
}[] = [
  {
    key: 'speed',
    label: 'Motion speed',
    description: 'How quickly the constellation travels.',
    min: 0,
    max: 2,
    step: 0.1,
    suffix: '×',
  },
  {
    key: 'density',
    label: 'Constellation density',
    description: 'The number of drifting points in the scene.',
    min: 0.5,
    max: 2,
    step: 0.1,
    suffix: '×',
  },
  {
    key: 'orbitScale',
    label: 'Orbit scale',
    description: 'The size of the path and portal composition.',
    min: 0.7,
    max: 1.4,
    step: 0.1,
    suffix: '×',
  },
];

function formatValue(value: number): string {
  return value.toFixed(1);
}

export function StudioControls({ values, onChange, onReset }: StudioControlsProps) {
  return (
    <section className={styles.controls} aria-labelledby="studio-controls-heading">
      <div className={styles.headingRow}>
        <div>
          <p className={styles.eyebrow}>Live controls</p>
          <h3 id="studio-controls-heading">Shape the moment</h3>
        </div>
        <button type="button" className={styles.reset} onClick={onReset}>
          Reset
        </button>
      </div>

      <div className={styles.controlList}>
        {CONTROL_DEFINITIONS.map((control) => (
          <label className={styles.control} key={control.key}>
            <span className={styles.controlHeader}>
              <span>
                <strong>{control.label}</strong>
                <small>{control.description}</small>
              </span>
              <output htmlFor={`studio-control-${control.key}`}>
                {formatValue(values[control.key])}
                {control.suffix}
              </output>
            </span>
            <input
              id={`studio-control-${control.key}`}
              type="range"
              min={control.min}
              max={control.max}
              step={control.step}
              value={values[control.key]}
              aria-label={control.label}
              onChange={(event) => onChange(control.key, Number(event.target.value))}
            />
          </label>
        ))}
      </div>
    </section>
  );
}
