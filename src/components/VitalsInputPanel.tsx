import React from 'react';
import type { PatientVitals } from '../engine/types';

interface VitalsInputPanelProps {
  vitals: PatientVitals;
  onChange: (next: PatientVitals) => void;
}

export const VitalsInputPanel: React.FC<VitalsInputPanelProps> = ({
  vitals,
  onChange,
}) => {
  const sliders: Array<{
    key: keyof PatientVitals;
    label: string;
    unit: string;
    min: number;
    max: number;
    step: number;
  }> = [
    { key: 'systolicBp', label: 'Systolic BP', unit: 'mmHg', min: 85, max: 200, step: 2 },
    { key: 'diastolicBp', label: 'Diastolic BP', unit: 'mmHg', min: 55, max: 130, step: 2 },
    { key: 'spo2Pct', label: 'SpO₂ Saturation', unit: '%', min: 82, max: 100, step: 1 },
    { key: 'bloodGlucoseMgDl', label: 'Random Blood Glucose', unit: 'mg/dL', min: 50, max: 400, step: 5 },
    { key: 'tempFahrenheit', label: 'Body Temperature', unit: '°F', min: 96.5, max: 105.0, step: 0.2 },
    { key: 'heartRateBpm', label: 'Heart Rate', unit: 'bpm', min: 40, max: 150, step: 2 },
  ];

  return (
    <section className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          Point-of-Care Vitals Capture
        </h2>
        <span className="text-[11px] font-mono text-neutral-500 dark:text-[#888888]">
          Live NEWS2 Recalculation
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {sliders.map((s) => (
          <div
            key={s.key}
            className="rounded-md border border-black/[0.06] dark:border-white/[0.06] bg-white dark:bg-black p-3"
          >
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-neutral-600 dark:text-[#888888]">{s.label}</span>
              <span className="font-mono tabular-nums font-semibold text-neutral-900 dark:text-white">
                {s.key === 'tempFahrenheit'
                  ? vitals[s.key].toFixed(1)
                  : vitals[s.key]}{' '}
                <span className="font-normal text-neutral-400">{s.unit}</span>
              </span>
            </div>
            <input
              type="range"
              min={s.min}
              max={s.max}
              step={s.step}
              value={vitals[s.key]}
              onChange={(e) =>
                onChange({ ...vitals, [s.key]: Number(e.target.value) })
              }
              aria-label={s.label}
              className="w-full h-1.5 rounded-lg bg-neutral-200 dark:bg-neutral-800 appearance-none cursor-pointer accent-[#0070F3]"
            />
          </div>
        ))}
      </div>
    </section>
  );
};
