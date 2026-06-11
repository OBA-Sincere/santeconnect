import type { User, JournalEntry, AdminStats, NationalStats, RegionRupture, ConsommationEntry } from '@/types';
import { mockUsers, mockJournal, mockAdminStats, mockNationalStats, mockRegionRuptures, mockConsommation } from '@/data/mock-users';

export async function getUsers(): Promise<User[]> {
  return mockUsers;
}

export async function getAdminStats(): Promise<AdminStats> {
  return mockAdminStats;
}

export async function getJournal(): Promise<JournalEntry[]> {
  return mockJournal;
}

export async function getNationalStats(): Promise<NationalStats> {
  return mockNationalStats;
}

export async function getRegionRuptures(): Promise<RegionRupture[]> {
  return mockRegionRuptures;
}

export async function getConsommation(): Promise<ConsommationEntry[]> {
  return mockConsommation;
}
