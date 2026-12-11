import { describe, expect, it } from 'vitest';
import { RURAL_PATIENT_CASES } from '../../data/ruralPatients';
import {
  buildReferralMarkdown,
  evaluateClinicalTriage,
} from '../clinicalTriageEngine';

describe('clinicalTriageEngine', () => {
  it('routes hypoxemic pediatric fever case to RED immediate tele-doctor escalation', () => {
    const puruliaChild = RURAL_PATIENT_CASES[2];
    const triage = evaluateClinicalTriage(puruliaChild.vitals);
    expect(triage.acuity).toBe('RED');
    expect(triage.slaMinutes).toBe(10);
    expect(triage.flaggedVitals.some((v) => v.parameter === 'SpO₂')).toBe(true);
  });

  it('routes normal wellness camp vitals to GREEN CHW home care', () => {
    const maldaWellness = RURAL_PATIENT_CASES[3];
    const triage = evaluateClinicalTriage(maldaWellness.vitals);
    expect(triage.acuity).toBe('GREEN');
    expect(triage.riskScore).toBe(0);
    expect(triage.flaggedVitals).toHaveLength(0);
  });

  it('builds a complete MD referral Markdown summary', () => {
    const pat = RURAL_PATIENT_CASES[0];
    const triage = evaluateClinicalTriage(pat.vitals);
    const md = buildReferralMarkdown(pat, pat.vitals, triage);
    expect(md).toContain('iKure WHIMS Point-of-Care Referral');
    expect(md).toContain(pat.patientName);
  });
});
