import React from 'react';
import { HeartPulse, Sun, Moon } from 'lucide-react';
import type { RuralPatientCase } from '../engine/types';

interface WhimsHeaderProps {
  patients: RuralPatientCase[];
  selectedPatientId: string;
  onSelectPatient: (id: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const WhimsHeader: React.FC<WhimsHeaderProps> = ({
  patients,
  selectedPatientId,
  onSelectPatient,
  isDark,
  onToggleTheme,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-black/[0.08] dark:border-white/[0.08] bg-white/80 dark:bg-black/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-8 w-8 rounded-md border border-black/[0.1] dark:border-white/[0.14] bg-neutral-100 dark:bg-[#111111] flex items-center justify-center shrink-0">
            <HeartPulse className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-white truncate">
                iKure WHIMS Triage
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] dark:border-white/[0.1] bg-neutral-100 dark:bg-[#111111] px-2 py-0.5 text-[11px] font-mono text-neutral-600 dark:text-[#888888]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Point-of-Care
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto">
          <div className="flex items-center rounded-md border border-black/[0.08] dark:border-white/[0.08] bg-neutral-100 dark:bg-[#0A0A0A] p-0.5">
            {patients.map((p) => {
              const active = p.id === selectedPatientId;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onSelectPatient(p.id)}
                  className={`px-2.5 py-1 rounded text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-black text-white dark:bg-white dark:text-black'
                      : 'text-neutral-600 hover:text-black dark:text-[#888888] dark:hover:text-white'
                  }`}
                >
                  {p.patientName.split(' ')[0]}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            className="inline-flex items-center justify-center h-8 w-8 rounded-md border border-black/[0.1] dark:border-white/[0.12] bg-neutral-50 dark:bg-[#111111] hover:border-black/25 dark:hover:border-white/25 text-neutral-700 dark:text-[#EDEDED] transition-colors shrink-0"
          >
            {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </header>
  );
};
