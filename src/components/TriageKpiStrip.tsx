import React from 'react';
import type { ClinicalTriageResult } from '../engine/types';

interface TriageKpiStripProps {
  triage: ClinicalTriageResult;
  escalatedCount: number;
}

export const TriageKpiStrip: React.FC<TriageKpiStripProps> = ({
  triage,
  escalatedCount,
}) => {
  const acuityStyles =
    triage.acuity === 'RED'
      ? 'border-rose-500/40 bg-rose-500/[0.06] text-rose-600 dark:text-rose-400'
      : triage.acuity === 'AMBER'
      ? 'border-amber-500/40 bg-amber-500/[0.06] text-amber-600 dark:text-amber-400'
      : 'border-emerald-500/40 bg-emerald-500/[0.06] text-emerald-600 dark:text-emerald-400';

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <div className={`rounded-lg border p-4 transition-colors ${acuityStyles}`}>
        <div className="text-[11px] font-mono uppercase tracking-wider opacity-80">
          Triage Acuity Tier
        </div>
        <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums">
          {triage.acuity}
        </div>
        <div className="mt-1 text-xs opacity-85 truncate">
          {triage.routingTarget}
        </div>
      </div>

      <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-4 hover:border-black/20 dark:hover:border-white/20 transition-colors">
        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          NEWS2 Risk Score
        </div>
        <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums text-neutral-900 dark:text-white">
          {triage.riskScore}
          <span className="text-xs font-normal text-neutral-500 dark:text-[#888888]">
            /15
          </span>
        </div>
        <div className="mt-1 text-xs text-neutral-500 dark:text-[#888888] tabular-nums">
          {triage.flaggedVitals.length} abnormal vital(s)
        </div>
      </div>

      <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-4 hover:border-black/20 dark:hover:border-white/20 transition-colors">
        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          Consult Response SLA
        </div>
        <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums text-neutral-900 dark:text-white">
          {triage.slaMinutes >= 60
            ? `${Math.round(triage.slaMinutes / 60)} hr`
            : `${triage.slaMinutes} min`}
        </div>
        <div className="mt-1 text-xs text-neutral-500 dark:text-[#888888]">
          Target physician pickup window
        </div>
      </div>

      <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-4 hover:border-black/20 dark:hover:border-white/20 transition-colors">
        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          Tele-Consult Queue
        </div>
        <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums text-[#0070F3]">
          {escalatedCount} active
        </div>
        <div className="mt-1 text-xs text-neutral-500 dark:text-[#888888]">
          Synced to Kolkata Hub MD
        </div>
      </div>
    </section>
  );
};
