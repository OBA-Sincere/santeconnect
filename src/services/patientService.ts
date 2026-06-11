import type { Patient } from '@/types';

const mockPatient: Patient = {
  id: 'PAT-001',
  name: 'Sinso Pierre',
  age: 34,
  bloodGroup: 'B+',
  city: 'Brazzaville',
  patientRef: 'PAT-001',
  constantes: [
    { label: 'Tension',  value: '138/85',  severity: 'low' },
    { label: 'Pouls',    value: '72 bpm',  severity: 'ok'  },
    { label: 'IMC',      value: '24.1',    severity: 'ok'  },
    { label: 'Temp.',    value: '37.2°C',  severity: 'ok'  },
  ],
  antecedents: ['Hypertension artérielle', 'Diabète type 2'],
  allergies:   ['Pénicilline'],
  history: [
    { date: '2024-05-15', label: 'Ordonnance #2041 — Dr. Mabiala' },
    { date: '2024-04-02', label: 'Ordonnance #2030 — Dr. Okemba'  },
  ],
};

export async function getPatient(): Promise<Patient> {
  return mockPatient;
}

export async function getCurrentPatient(): Promise<Patient> {
  return mockPatient;
}
