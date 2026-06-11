import { NextResponse } from 'next/server';
import { getStocks } from '@/services/stockService';

export async function GET() {
  const stocks = await getStocks();
  return NextResponse.json(stocks);
}
