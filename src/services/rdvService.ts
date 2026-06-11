import type { Rdv } from '@/types';
import { mockRdvFile, mockMedecinStats } from '@/data/mock-rdv';

export async function getRdvFile(): Promise<Rdv[]> {
  return mockRdvFile;
}

export async function getMedecinStats() {
  return mockMedecinStats;
}
