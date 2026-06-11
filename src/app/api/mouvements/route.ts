import { NextResponse } from 'next/server';
import { getMouvements } from '@/services/mouvementService';

export async function GET() {
  const mouvements = await getMouvements();
  return NextResponse.json(mouvements);
}
