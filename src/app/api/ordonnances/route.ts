import { NextResponse } from 'next/server';
import { getOrdonnances } from '@/services/ordonnanceService';

export async function GET() {
  const ordonnances = await getOrdonnances();
  return NextResponse.json(ordonnances);
}
