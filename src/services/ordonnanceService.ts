import type { Ordonnance } from '@/types';
import { mockOrdonnances, mockPatientOrdonnance } from '@/data/mock-ordonnances';

export async function getOrdonnances(): Promise<Ordonnance[]> {
  return mockOrdonnances;
}

export async function getOrdonnanceById(id: string): Promise<Ordonnance | undefined> {
  return mockOrdonnances.find(o => o.id === id);
}

export async function getPatientOrdonnance() {
  return mockPatientOrdonnance;
}
