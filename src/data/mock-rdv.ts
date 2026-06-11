import type { Rdv } from '@/types';

export const mockRdvFile: Rdv[] = [
  { id: '1', time: '09:00', patientName: 'Awa N.',    reason: 'Suivi tension',      mode: 'vidéo',      severity: 'ok'  },
  { id: '2', time: '10:30', patientName: 'Jean K.',   reason: 'Douleur thoracique', mode: 'vidéo',      severity: 'low' },
  { id: '3', time: '14:30', patientName: 'Sinso P.',  reason: 'Contrôle',           mode: 'présentiel', severity: 'ok'  },
  { id: '4', time: '16:00', patientName: 'Marie L.',  reason: 'Première visite',    mode: 'vidéo',      severity: 'ok'  },
];

export const mockMedecinStats = {
  rdvToday: 6,
  teleconsultActive: 2,
  unreadMessages: 3,
  pendingOrdonnances: 1,
};
