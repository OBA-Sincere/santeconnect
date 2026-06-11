import type { Mouvement } from '@/types';

export const mockMouvements: Mouvement[] = [
  { time: '08:42', type: 'Sortie',  medicamentName: 'Amlodipine 5mg',     source: 'Ordonnance #2041',         delta: -2   },
  { time: '08:15', type: 'Entrée',  medicamentName: 'Paracétamol 1g',     source: 'Livraison CAMEC #LV-77',   delta: +200 },
  { time: '07:50', type: 'Perte',   medicamentName: 'Sérum glucosé 5%',   source: 'Casse — flacons',          delta: -4   },
  { time: 'Hier',  type: 'Retour',  medicamentName: 'Métronidazole',       source: 'Non utilisé — service',    delta: +6   },
  { time: 'Hier',  type: 'Sortie',  medicamentName: 'Amoxicilline 500mg', source: 'Ordonnance #2038',         delta: -10  },
];

export const mockMouvementsStats = {
  entreesH24: 200,
  sortiesH24: 42,
  pertesH24: 4,
  retoursH24: 6,
};

export const mockLivraisons = [
  { id: 'LV-77', label: 'Paracétamol +200',    steps: ['Commandée', 'Validée CAMEC', 'Expédiée', 'Reçue'], currentStep: 4, done: 4 },
  { id: 'LV-78', label: 'Métronidazole +200',  steps: ['Commandée', 'Validée CAMEC', 'Expédiée', 'Reçue'], currentStep: 2, done: 2 },
];
