export type AcuityTier = 'RED' | 'AMBER' | 'GREEN';

export interface PatientVitals {
  systolicBp: number;
  diastolicBp: number;
  spo2Pct: number;
  bloodGlucoseMgDl: number;
  tempFahrenheit: number;
  heartRateBpm: number;
}

export interface RuralPatientCase {
  id: string;
  chwId: string;
  hubLocation: string;
  patientName: string;
  ageYears: number;
  sex: 'F' | 'M';
  chiefComplaint: string;
  vitals: PatientVitals;
}

export interface VitalFlag {
  parameter: string;
  valueLabel: string;
  severity: AcuityTier;
  note: string;
}

export interface ClinicalTriageResult {
  riskScore: number;
  acuity: AcuityTier;
  routingTarget: string;
  slaMinutes: number;
  flaggedVitals: VitalFlag[];
  chwActions: string[];
}
