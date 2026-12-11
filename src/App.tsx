import { useEffect, useMemo, useState } from 'react';
import { RURAL_PATIENT_CASES } from './data/ruralPatients';
import { evaluateClinicalTriage } from './engine/clinicalTriageEngine';
import type { PatientVitals } from './engine/types';
import { WhimsHeader } from './components/WhimsHeader';
import { TriageKpiStrip } from './components/TriageKpiStrip';
import { VitalsInputPanel } from './components/VitalsInputPanel';
import { ProtocolAndQueuePanel } from './components/ProtocolAndQueuePanel';

export function App() {
  const [isDark, setIsDark] = useState<boolean>(true);
  const [selectedPatientId, setSelectedPatientId] = useState<string>(
    RURAL_PATIENT_CASES[0].id
  );
  const [vitalsById, setVitalsById] = useState<Record<string, PatientVitals>>(() => {
    const map: Record<string, PatientVitals> = {};
    for (const p of RURAL_PATIENT_CASES) {
      map[p.id] = { ...p.vitals };
    }
    return map;
  });
  const [escalatedIds, setEscalatedIds] = useState<Record<string, boolean>>({
    'pat-purulia-3': true,
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [isDark]);

  const patient = useMemo(
    () =>
      RURAL_PATIENT_CASES.find((p) => p.id === selectedPatientId) ??
      RURAL_PATIENT_CASES[0],
    [selectedPatientId]
  );

  const activeVitals = vitalsById[patient.id] ?? patient.vitals;
  const triage = useMemo(
    () => evaluateClinicalTriage(activeVitals),
    [activeVitals]
  );

  const escalatedCount = Object.values(escalatedIds).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-white text-neutral-900 dark:bg-black dark:text-[#EDEDED] flex flex-col transition-colors duration-150">
      <WhimsHeader
        patients={RURAL_PATIENT_CASES}
        selectedPatientId={patient.id}
        onSelectPatient={setSelectedPatientId}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
      />

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5 flex-1">
        <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <div className="text-[11px] font-mono text-neutral-500 dark:text-[#888888]">
              {patient.hubLocation} · {patient.chwId}
            </div>
            <h1 className="mt-0.5 text-base sm:text-lg font-semibold tracking-tight text-neutral-900 dark:text-white">
              {patient.patientName} ({patient.ageYears}y / {patient.sex}) —{' '}
              {patient.chiefComplaint}
            </h1>
          </div>
        </div>

        <TriageKpiStrip triage={triage} escalatedCount={escalatedCount} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <VitalsInputPanel
              vitals={activeVitals}
              onChange={(next) =>
                setVitalsById((prev) => ({ ...prev, [patient.id]: next }))
              }
            />
          </div>
          <div className="lg:col-span-5">
            <ProtocolAndQueuePanel
              patient={patient}
              vitals={activeVitals}
              triage={triage}
              isEscalated={Boolean(escalatedIds[patient.id])}
              onToggleEscalate={() =>
                setEscalatedIds((prev) => ({
                  ...prev,
                  [patient.id]: !prev[patient.id],
                }))
              }
            />
          </div>
        </div>
      </main>

      <footer className="border-t border-black/[0.08] dark:border-white/[0.08] py-4 text-center text-xs text-neutral-500 dark:text-[#666666]">
        iKure WHIMS Triage · Rural Point-of-Care Vitals &amp; Tele-Consult Router built for{' '}
        <a
          href="https://ikuretechsoft.com"
          target="_blank"
          rel="noreferrer"
          className="text-neutral-900 dark:text-[#EDEDED] hover:underline"
        >
          iKure
        </a>
      </footer>
    </div>
  );
}

export default App;
