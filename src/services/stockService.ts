import type { Stock } from '@/types';
import { mockStocks } from '@/data/mock-stocks';

export async function getStocks(): Promise<Stock[]> {
  return mockStocks;
}

export async function getStockByRef(ref: string): Promise<Stock | undefined> {
  return mockStocks.find(s => s.ref === ref);
}

export async function getNbPerimantBientot(): Promise<number> {
  return 1;
}

export async function getNbRuptures(): Promise<number> {
  return mockStocks.filter(s => s.severity === 'out').length;
}

export async function getNbSeuilBas(): Promise<number> {
  return mockStocks.filter(s => s.severity === 'low').length;
}

export async function getTotalRefs(): Promise<number> {
  return mockStocks.length;
}
