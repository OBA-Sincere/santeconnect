import type { Mouvement } from '@/types';
import { mockMouvements, mockMouvementsStats, mockLivraisons } from '@/data/mock-mouvements';

export async function getMouvements(): Promise<Mouvement[]> {
  return mockMouvements;
}

export async function getMouvementsStats() {
  return mockMouvementsStats;
}

export async function getLivraisons() {
  return mockLivraisons;
}
