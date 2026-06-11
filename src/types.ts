/* ============================================================
   types.ts — interfaces partagées SantéConnect
   La couche services/ et les pages importent ces types.
   Prisma les remplacera par ses types générés lors du branchement.
   ============================================================ */

export type Severity = 'ok' | 'low' | 'out';
export type SyncState = 'ok' | 'syncing' | 'off';

/* ---------- Stock ---------- */
export interface Stock {
  ref: string;
  name: string;
  quantity: number;
  threshold: number;
  lot: string;
  expiry: string;
  severity: Severity;
}

/* ---------- Ordonnance ---------- */
export interface OrdonnanceLine {
  name: string;
  dosage: string;
  inStock?: boolean;
  stockQty?: number;
}

export interface Ordonnance {
  id: string;
  patientName: string;
  doctorName: string;
  status: 'nouveau' | 'préparée' | 'retirée';
  isNew?: boolean;
  lines: OrdonnanceLine[];
  receivedAt?: string;
}

/* ---------- Rendez-vous ---------- */
export type RdvMode = 'vidéo' | 'présentiel';

export interface Rdv {
  id: string;
  time: string;
  patientName: string;
  reason: string;
  mode: RdvMode;
  severity: Severity;
}

/* ---------- Mouvement de stock ---------- */
export type MouvementType = 'Entrée' | 'Sortie' | 'Retour' | 'Perte';

export interface Mouvement {
  time: string;
  type: MouvementType;
  medicamentName: string;
  source: string;
  delta: number;
}

/* ---------- Livraison CAMEC ---------- */
export interface Livraison {
  id: string;
  label: string;
  currentStep: number;
  totalSteps: number;
}

/* ---------- Utilisateur ---------- */
export type UserRole = 'Médecin' | 'Pharmacien' | 'Patient' | 'Admin hôpital' | 'Admin' | 'Infirmier' | 'Laborantin';
export type UserStatus = 'actif' | 'en attente';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  roleCssClass: string;
  service: string;
  status: UserStatus;
}

/* ---------- Patient ---------- */
export interface Patient {
  id: string;
  name: string;
  age: number;
  bloodGroup: string;
  city: string;
  patientRef: string;
  constantes: { label: string; value: string; severity?: Severity }[];
  antecedents: string[];
  allergies: string[];
  history: { date: string; label: string }[];
}

/* ---------- Message / Thread ---------- */
export interface MessageThread {
  patientName: string;
  lastMessage: string;
  unreadCount: number;
}

/* ---------- Journal ---------- */
export interface JournalEntry {
  timestamp: string;
  userName: string;
  action: string;
  detail: string;
  type: string;
}

/* ---------- Stats admin hôpital ---------- */
export interface AdminStats {
  totalUsers: number;
  actifs: number;
  medecins: number;
  pharmaciens: number;
}

/* ---------- Stats nationales ---------- */
export interface NationalStats {
  fosas: string;
  patients: string;
  ruptures: number;
  tauxSync: string;
  regions: { name: string; sync: number }[];
  activity: { label: string; value: string; color?: string }[];
}

export interface RegionRupture {
  medicament: string;
  region: string;
  fosa: string;
  severity: Severity;
  duree: string;
}

export interface ConsommationEntry {
  name: string;
  unites: number;
}
