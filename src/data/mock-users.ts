import type { User, JournalEntry, AdminStats, NationalStats, RegionRupture, ConsommationEntry } from '@/types';

export const mockUsers: User[] = [
  { id: 'USR-001', name: 'Dr. Mabiala',      role: 'Médecin',    roleCssClass: 'pill-green', service: 'Cardiologie',        status: 'actif'      },
  { id: 'USR-002', name: 'A. Loemba',        role: 'Pharmacien', roleCssClass: 'pill-or',    service: 'Pharmacie centrale', status: 'actif'      },
  { id: 'USR-003', name: 'S. Oba',           role: 'Infirmier',  roleCssClass: 'pill-line',  service: 'Soins généraux',     status: 'actif'      },
  { id: 'USR-004', name: 'G. Nkodia',        role: 'Médecin',    roleCssClass: 'pill-green', service: 'Médecine générale',  status: 'en attente' },
  { id: 'USR-005', name: 'Admin Talangaï',   role: 'Admin',      roleCssClass: 'pill-ghost', service: 'Direction',          status: 'actif'      },
];

export const mockAdminStats: AdminStats = {
  totalUsers:  128,
  actifs:      121,
  medecins:    4,
  pharmaciens: 2,
};

export const mockJournal: JournalEntry[] = [
  { timestamp: '09:12', userName: 'Admin Talangaï', action: "Invitation utilisateur",   detail: 'A invité G. Nkodia (Médecin)',                  type: 'Modification' },
  { timestamp: '08:47', userName: 'Dr. Mabiala',    action: "Signature ordonnance",      detail: "Ordonnance #2041 — Amlodipine + Paracétamol",    type: 'Validation'   },
  { timestamp: '08:15', userName: 'A. Loemba',      action: "Réception livraison CAMEC", detail: 'Livraison #LV-77 — Paracétamol +200 u',          type: 'Commande'     },
  { timestamp: '08:01', userName: 'A. Loemba',      action: "Connexion",                 detail: 'Depuis 196.203.X.X — HRD Talangaï',              type: 'Connexion'    },
  { timestamp: 'Hier',  userName: 'Admin Talangaï', action: "Modification des droits",   detail: 'Droits de A. Loemba mis à jour (Pharmacien)',    type: 'Modification' },
  { timestamp: 'Hier',  userName: 'Système',        action: "Alerte rupture",             detail: 'Seuil critique atteint : Métronidazole 250mg',   type: 'Erreur'       },
];

export const mockNationalStats: NationalStats = {
  fosas:    '312 / 840',
  patients: '148 432',
  ruptures: 47,
  tauxSync: '37%',
  regions: [
    { name: 'Brazzaville',  sync: 78 },
    { name: 'Pointe-Noire', sync: 62 },
    { name: 'Dolisie',      sync: 44 },
    { name: 'Owando',       sync: 31 },
    { name: 'Impfondo',     sync: 18 },
  ],
  activity: [
    { label: 'Ordonnances (24h)',    value: '1 284'  },
    { label: 'Consultations (24h)',  value: '874'    },
    { label: 'Ruptures signalées',   value: '47',  color: 'var(--red)'   },
    { label: 'Commandes CAMEC',      value: '12',  color: 'var(--or)'    },
  ],
};

export const mockRegionRuptures: RegionRupture[] = [
  { medicament: 'Métronidazole 250mg',  region: 'Brazzaville',  fosa: 'CHU de Brazzaville',   severity: 'out', duree: '6 j'  },
  { medicament: 'Ringer lactate',       region: 'Pointe-Noire', fosa: 'HGD Pointe-Noire',     severity: 'out', duree: '3 j'  },
  { medicament: 'Amoxicilline 500mg',   region: 'Dolisie',      fosa: 'HRD Dolisie',          severity: 'low', duree: '2 j'  },
  { medicament: 'Paracétamol 1g',       region: 'Owando',       fosa: 'CS Owando',            severity: 'low', duree: '1 j'  },
  { medicament: 'Sérum glucosé 5%',     region: 'Brazzaville',  fosa: 'HRD Talangaï',         severity: 'low', duree: '4 h'  },
];

export const mockConsommation: ConsommationEntry[] = [
  { name: 'Paracétamol 1g',       unites: 48200 },
  { name: 'Amoxicilline 500mg',   unites: 39100 },
  { name: 'Sérum glucosé 5%',     unites: 28400 },
  { name: 'Amlodipine 5mg',       unites: 19800 },
  { name: 'Métronidazole 250mg',  unites: 14200 },
  { name: 'Ringer lactate',       unites: 11600 },
];
