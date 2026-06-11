import type { Stock } from '@/types';

export const mockStocks: Stock[] = [
  { ref: 'MTR-250', name: 'Métronidazole 250mg', quantity: 0,   threshold: 60,  lot: '—',   expiry: 'rupture', severity: 'out' },
  { ref: 'RNG-500', name: 'Ringer lactate',       quantity: 0,   threshold: 40,  lot: '—',   expiry: 'rupture', severity: 'out' },
  { ref: 'AHX-500', name: 'Amoxicilline 500mg',   quantity: 12,  threshold: 50,  lot: 'B-204', expiry: '03/26', severity: 'low' },
  { ref: 'AML-005', name: 'Amlodipine 5mg',       quantity: 28,  threshold: 40,  lot: 'A-061', expiry: '07/25', severity: 'low' },
  { ref: 'PAR-1000', name: 'Paracétamol 1g',      quantity: 340, threshold: 100, lot: 'C-118', expiry: '11/26', severity: 'ok'  },
  { ref: 'SER-G5',  name: 'Sérum glucosé 5%',     quantity: 145, threshold: 80,  lot: 'D-302', expiry: '09/26', severity: 'ok'  },
];
