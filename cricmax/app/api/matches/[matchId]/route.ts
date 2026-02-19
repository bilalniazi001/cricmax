// app/api/matches/[matchId]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ matchId: string }> }
) {
  try {
    const { matchId } = await params;
    const match = await prisma.match.findUnique({
      where: { id: matchId },
      include: {
        homeTeam: true,
        awayTeam: true,
        liveScore: true,
        scorecard: {
          include: {
            innings: {
              include: {
                battingStats: true,
                bowlingStats: true,
              },
            },
          },
        },
        commentary: {
          orderBy: { createdAt: 'desc' },
        },
        squads: {
          include: {
            team: true,
          },
        },
      },
    });

    if (!match) {
      return NextResponse.json({ error: 'Match not found' }, { status: 404 });
    }

    return NextResponse.json(match);
  } catch (error) {
    console.error('Failed to fetch match:', error);
    return NextResponse.json({ error: 'Failed to fetch match' }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ matchId: string }> }
) {
  try {
    const { matchId } = await params;
    const data = await request.json();

    const match = await prisma.match.update({
      where: { id: matchId },
      data: {
        status: data.status,
        tossInfo: data.tossInfo,
        manOfTheMatch: data.manOfTheMatch,
        result: data.result,
        resultMargin: data.resultMargin,
        endTime: data.endTime ? new Date(data.endTime) : undefined,
      },
      include: {
        homeTeam: true,
        awayTeam: true,
        liveScore: true,
      },
    });

    return NextResponse.json(match);
  } catch (error) {
    console.error('Failed to update match:', error);
    return NextResponse.json({ error: 'Failed to update match' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ matchId: string }> }
) {
  try {
    const { matchId } = await params;
    await prisma.match.delete({
      where: { id: matchId },
    });

    return NextResponse.json({ message: 'Match deleted' });
  } catch (error) {
    console.error('Failed to delete match:', error);
    return NextResponse.json({ error: 'Failed to delete match' }, { status: 500 });
  }
}
