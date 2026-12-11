import React, { useState } from 'react';
import { Check, Copy, PhoneCall, CheckCircle2, AlertTriangle } from 'lucide-react';
import type {
  ClinicalTriageResult,
  PatientVitals,
  RuralPatientCase,
} from '../engine/types';
import { buildReferralMarkdown } from '../engine/clinicalTriageEngine';

interface ProtocolAndQueuePanelProps {
  patient: RuralPatientCase;
  vitals: PatientVitals;
  triage: ClinicalTriageResult;
  isEscalated: boolean;
  onToggleEscalate: () => void;
}

export const ProtocolAndQueuePanel: React.FC<ProtocolAndQueuePanelProps> = ({
  patient,
  vitals,
  triage,
  isEscalated,
  onToggleEscalate,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const md = buildReferralMarkdown(patient, vitals, triage);
    navigator.clipboard?.writeText(md).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          CHW Clinical Protocol &amp; Escalation
        </h2>
        <span className="font-mono text-[11px] text-neutral-500 dark:text-[#888888]">
          {patient.chwId}
        </span>
      </div>

      {triage.flaggedVitals.length > 0 && (
        <div className="space-y-2">
          {triage.flaggedVitals.map((flag) => (
            <div
              key={flag.parameter}
              className={`rounded-md border px-3 py-2 flex items-center justify-between text-xs ${
                flag.severity === 'RED'
                  ? 'border-rose-500/35 bg-rose-500/[0.06] text-rose-700 dark:text-rose-300'
                  : 'border-amber-500/35 bg-amber-500/[0.06] text-amber-700 dark:text-amber-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                <div>
                  <span className="font-semibold">{flag.parameter}:</span>{' '}
                  <span className="font-mono">{flag.valueLabel}</span>
                  <div className="text-[11px] opacity-85">{flag.note}</div>
                </div>
              </div>
              <span className="font-mono text-[10px] font-bold uppercase">
                {flag.severity}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="rounded-md border border-black/[0.06] dark:border-white/[0.06] bg-white dark:bg-black p-3.5 space-y-2">
        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          Mandatory Field Actions
        </div>
        <ul className="space-y-1.5 text-xs text-neutral-700 dark:text-[#EDEDED]">
          {triage.chwActions.map((act, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
              <span>{act}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
        <button
          type="button"
          onClick={onToggleEscalate}
          className={`inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-2 text-xs font-semibold transition-colors ${
            isEscalated
              ? 'border border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
              : 'bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200'
          }`}
        >
          <PhoneCall className="h-3.5 w-3.5" />
          {isEscalated ? 'Queued for Tele-MD ✓' : 'Dispatch to Tele-Doctor'}
        </button>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center justify-center gap-1.5 rounded-md border border-black/[0.12] dark:border-white/[0.14] bg-white dark:bg-[#111111] hover:border-black/30 dark:hover:border-white/30 px-3 py-2 text-xs font-medium text-neutral-800 dark:text-[#EDEDED] transition-colors"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-500" />
              Referral Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy MD Referral Brief
            </>
          )}
        </button>
      </div>
    </section>
  );
};
