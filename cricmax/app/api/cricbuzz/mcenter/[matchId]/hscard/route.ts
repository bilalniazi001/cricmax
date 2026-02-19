// app/api/cricbuzz/mcenter/[matchId]/hscard/route.ts
// Cricbuzz match center scorecard: mcenter/v1/{matchId}/hscard
import { NextRequest, NextResponse } from 'next/server';

const RAPIDAPI_HOST = process.env.RAPIDAPI_HOST || 'cricbuzz-cricket.p.rapidapi.com';
const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY || process.env.NEXT_PUBLIC_RAPIDAPI_KEY;

async function fetchHscard(matchId: string) {
  const url = `https://${RAPIDAPI_HOST}/mcenter/v1/${matchId}/hscard`;
  const res = await fetch(url, {
    headers: {
      'x-rapidapi-host': RAPIDAPI_HOST,
      'x-rapidapi-key': RAPIDAPI_KEY || '',
    },
    cache: 'no-store',
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Cricbuzz hscard API ${res.status}: ${text.slice(0, 200)}`);
  }
  return res.json();
}

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ matchId: string }> }
) {
  if (!RAPIDAPI_KEY) {
    return NextResponse.json(
      { error: 'Missing RAPIDAPI_KEY or NEXT_PUBLIC_RAPIDAPI_KEY in environment' },
      { status: 500 }
    );
  }

  try {
    const { matchId } = await context.params;
    if (!matchId) {
      return NextResponse.json({ error: 'matchId is required' }, { status: 400 });
    }
    const data = await fetchHscard(matchId);
    return NextResponse.json(data);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to fetch hscard';
    console.error('Cricbuzz hscard API error:', message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
