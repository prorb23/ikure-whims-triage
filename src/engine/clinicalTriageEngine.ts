import type {
  AcuityTier,
  ClinicalTriageResult,
  PatientVitals,
  RuralPatientCase,
  VitalFlag,
} from './types';

/**
 * Evaluates point-of-care patient vitals using deterministic NEWS2-inspired
 * clinical thresholds to route rural CHW cases to Tele-Doctors or Hub Clinics.
 */
export function evaluateClinicalTriage(vitals: PatientVitals): ClinicalTriageResult {
  let riskScore = 0;
  const flaggedVitals: VitalFlag[] = [];
  const chwActions: string[] = [];

  // 1. SpO2 Oxygen Saturation
  if (vitals.spo2Pct <= 91) {
    riskScore += 4;
    flaggedVitals.push({
      parameter: 'SpO₂',
      valueLabel: `${vitals.spo2Pct}%`,
      severity: 'RED',
      note: 'Hypoxemia threshold (≤91%)',
    });
    chwActions.push('Initiate supplemental O₂ / pulse-ox monitoring & urgent MD consult.');
  } else if (vitals.spo2Pct <= 94) {
    riskScore += 2;
    flaggedVitals.push({
      parameter: 'SpO₂',
      valueLabel: `${vitals.spo2Pct}%`,
      severity: 'AMBER',
      note: 'Borderline saturation (92–94%)',
    });
  }

  // 2. Blood Pressure (Hypertensive urgency / Pre-eclampsia screen)
  if (vitals.systolicBp >= 160 || vitals.diastolicBp >= 105) {
    riskScore += 4;
    flaggedVitals.push({
      parameter: 'Blood Pressure',
      valueLabel: `${vitals.systolicBp}/${vitals.diastolicBp} mmHg`,
      severity: 'RED',
      note: 'Severe hypertension / pre-eclampsia risk',
    });
    chwActions.push('Repeat BP after 5 min rest; screen for proteinuria & headache.');
  } else if (vitals.systolicBp >= 140 || vitals.diastolicBp >= 90) {
    riskScore += 2;
    flaggedVitals.push({
      parameter: 'Blood Pressure',
      valueLabel: `${vitals.systolicBp}/${vitals.diastolicBp} mmHg`,
      severity: 'AMBER',
      note: 'Stage-2 elevated BP (≥140/90)',
    });
    chwActions.push('Log 3-day BP diary & schedule hub physician review.');
  }

  // 3. Random Blood Glucose
  if (vitals.bloodGlucoseMgDl >= 250 || vitals.bloodGlucoseMgDl < 70) {
    riskScore += 3;
    flaggedVitals.push({
      parameter: 'Blood Glucose',
      valueLabel: `${vitals.bloodGlucoseMgDl} mg/dL`,
      severity: vitals.bloodGlucoseMgDl >= 300 || vitals.bloodGlucoseMgDl < 60 ? 'RED' : 'AMBER',
      note:
        vitals.bloodGlucoseMgDl < 70
          ? 'Hypoglycemia alert (<70 mg/dL)'
          : 'Hyperglycemia alert (≥250 mg/dL)',
    });
    chwActions.push(
      vitals.bloodGlucoseMgDl < 70
        ? 'Administer 15g oral glucose & re-check in 15 mins.'
        : 'Check urine ketones & escalate for insulin/OHA titration.'
    );
  }

  // 4. Temperature
  if (vitals.tempFahrenheit >= 102.0) {
    riskScore += 2;
    flaggedVitals.push({
      parameter: 'Temperature',
      valueLabel: `${vitals.tempFahrenheit.toFixed(1)} °F`,
      severity: 'AMBER',
      note: 'High-grade pyrexia (≥102 °F)',
    });
    chwActions.push('Perform malaria/dengue RDT & tepid sponging.');
  }

  // 5. Heart Rate
  if (vitals.heartRateBpm >= 115 || vitals.heartRateBpm <= 50) {
    riskScore += 2;
    flaggedVitals.push({
      parameter: 'Heart Rate',
      valueLabel: `${vitals.heartRateBpm} bpm`,
      severity: 'AMBER',
      note: vitals.heartRateBpm >= 115 ? 'Tachycardia (≥115 bpm)' : 'Bradycardia (≤50 bpm)',
    });
  }

  const hasRedVital = flaggedVitals.some((v) => v.severity === 'RED');
  let acuity: AcuityTier = 'GREEN';
  if (hasRedVital || riskScore >= 6) {
    acuity = 'RED';
  } else if (riskScore >= 2) {
    acuity = 'AMBER';
  }

  const routingTarget =
    acuity === 'RED'
      ? 'Immediate Tele-Doctor Video Escalation'
      : acuity === 'AMBER'
      ? 'Same-Day Hub Physician Queue'
      : 'CHW Home Care & Preventive Protocol';

  const slaMinutes = acuity === 'RED' ? 10 : acuity === 'AMBER' ? 120 : 1440;

  if (chwActions.length === 0) {
    chwActions.push('All vitals within normal band. Record visit in WHIMS & schedule 30-day check.');
  }

  return {
    riskScore,
    acuity,
    routingTarget,
    slaMinutes,
    flaggedVitals,
    chwActions,
  };
}

export function buildReferralMarkdown(
  patient: RuralPatientCase,
  vitals: PatientVitals,
  triage: ClinicalTriageResult
): string {
  const flags =
    triage.flaggedVitals.length > 0
      ? triage.flaggedVitals
          .map((f) => `- **${f.parameter}:** ${f.valueLabel} (${f.severity}) — ${f.note}`)
          .join('\n')
      : '- All vitals within normal baseline.';

  return `# iKure WHIMS Point-of-Care Referral (${triage.acuity})

- **Patient:** ${patient.patientName} (${patient.ageYears}y / ${patient.sex})
- **Hub / CHW:** ${patient.hubLocation} · ${patient.chwId}
- **Complaint:** ${patient.chiefComplaint}
- **Risk Score:** ${triage.riskScore} · **Routing:** ${triage.routingTarget} (SLA ${triage.slaMinutes} min)

## Recorded Vitals
- BP: ${vitals.systolicBp}/${vitals.diastolicBp} mmHg | SpO₂: ${vitals.spo2Pct}% | RBS: ${vitals.bloodGlucoseMgDl} mg/dL | Temp: ${vitals.tempFahrenheit.toFixed(1)} °F | HR: ${vitals.heartRateBpm} bpm

## Flagged Alerts
${flags}
`;
}
