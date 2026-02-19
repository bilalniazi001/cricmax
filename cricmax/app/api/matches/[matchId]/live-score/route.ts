// app/api/matches/[matchId]/live-score/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ matchId: string }> }
) {
  try {
    const { matchId } = await params;
    const liveScore = await prisma.liveScore.findUnique({
      where: { matchId },
    });

    if (!liveScore) {
      return NextResponse.json({ error: 'Live score not found' }, { status: 404 });
    }

    return NextResponse.json(liveScore);
  } catch (error) {
    console.error('Failed to fetch live score:', error);
    return NextResponse.json({ error: 'Failed to fetch live score' }, { status: 500 });
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ matchId: string }> }
) {
  try {
    const { matchId } = await params;
    const data = await request.json();

    const liveScore = await prisma.liveScore.upsert({
      where: { matchId },
      update: {
        homeTeamScore: data.homeTeamScore,
        homeTeamWickets: data.homeTeamWickets,
        homeTeamOvers: data.homeTeamOvers,
        awayTeamScore: data.awayTeamScore,
        awayTeamWickets: data.awayTeamWickets,
        awayTeamOvers: data.awayTeamOvers,
        currentBattingTeamId: data.currentBattingTeamId,
        currentRun: data.currentRun,
        targetRuns: data.targetRuns,
        requiredRunRate: data.requiredRunRate,
      },
      create: {
        matchId,
        homeTeamScore: data.homeTeamScore || 0,
        homeTeamWickets: data.homeTeamWickets || 0,
        homeTeamOvers: data.homeTeamOvers || 0,
        awayTeamScore: data.awayTeamScore || 0,
        awayTeamWickets: data.awayTeamWickets || 0,
        awayTeamOvers: data.awayTeamOvers || 0,
      },
    });

    return NextResponse.json(liveScore, { status: 200 });
  } catch (error) {
    console.error('Failed to update live score:', error);
    return NextResponse.json({ error: 'Failed to update live score' }, { status: 500 });
  }
}
