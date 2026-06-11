import type { Ordonnance } from '@/types';

export const mockOrdonnances: Ordonnance[] = [
  {
    id: '2041',
    patientName: 'Sinso P.',
    doctorName: 'Dr. Mabiala',
    status: 'nouveau',
    isNew: true,
    receivedAt: 'il y a 4 min',
    lines: [
      { name: 'Amlodipine 5mg',  dosage: '1/j · 30j',    inStock: true, stockQty: 28  },
      { name: 'Paracétamol 1g',  dosage: 'si douleur',    inStock: true, stockQty: 340 },
    ],
  },
  {
    id: '2040',
    patientName: 'Awa N.',
    doctorName: 'Dr. Mabiala',
    status: 'préparée',
    lines: [
      { name: 'Amoxicilline 500mg', dosage: '1 cp × 3/j · 7 j', inStock: true, stockQty: 12 },
    ],
  },
  {
    id: '2039',
    patientName: 'Jean K.',
    doctorName: 'Dr. Okemba',
    status: 'retirée',
    lines: [
      { name: 'Métronidazole 250mg', dosage: '2 cp/j · 5 j', inStock: false, stockQty: 0 },
    ],
  },
];

export const mockPatientOrdonnance = {
  id: '2041',
  doctorName: 'Dr. Mabiala',
  lines: [
    { name: 'Amoxicilline 500mg', dosage: '1 cp × 3 / jour · 7 j' },
    { name: 'Paracétamol 1g',     dosage: 'si douleur · max 3/j' },
  ],
  steps: [
    { label: 'Prescrite',              done: true,  current: false },
    { label: 'Reçue par la pharmacie', done: true,  current: false },
    { label: 'En préparation',         done: true,  current: false },
    { label: 'Prête à retirer',        done: false, current: true  },
  ],
};
