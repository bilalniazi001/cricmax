// app/api/squads/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const squads = await prisma.squad.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json(squads);
  } catch (error) {
    console.error('Failed to fetch squads:', error);
    return NextResponse.json({ error: 'Failed to fetch squads' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    // Validate required fields
    if (!data.teamId) {
      return NextResponse.json({ error: 'teamId is required' }, { status: 400 });
    }

    if (!Array.isArray(data.players) || data.players.length === 0) {
      return NextResponse.json({ error: 'At least one player is required' }, { status: 400 });
    }

    // Validate each player
    for (const player of data.players) {
      if (!player.name || !player.speciality || !player.age || !player.picture) {
        return NextResponse.json(
          { error: 'Each player must have name, speciality, age, and picture' },
          { status: 400 }
        );
      }
    }

    // Create squad
    const squad = await prisma.squad.create({
      data: {
        teamId: data.teamId,
        matchId: data.matchId || null,
        captainId: data.captainId || null,
        players: JSON.stringify(data.players), // Store players as JSON string
      },
    });

    return NextResponse.json(squad, { status: 201 });
  } catch (error) {
    console.error('Failed to create squad:', error);
    return NextResponse.json({ error: 'Failed to create squad' }, { status: 500 });
  }
}
