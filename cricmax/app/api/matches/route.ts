// app/api/matches/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET all matches
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status'); // live, scheduled, completed

    const where = status ? { status } : {};

    const matches = await prisma.match.findMany({
      where,
      include: {
        homeTeam: true,
        awayTeam: true,
        liveScore: true,
        squads: {
          include: {
            team: true,
          },
        },
      },
      orderBy: {
        startTime: 'desc',
      },
    });

    return NextResponse.json(matches);
  } catch (error) {
    console.error('Failed to fetch matches:', error);
    return NextResponse.json({ error: 'Failed to fetch matches' }, { status: 500 });
  }
}

// POST create a match
export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    const match = await prisma.match.create({
      data: {
        title: data.title,
        series: data.series,
        format: data.format,
        status: data.status || 'scheduled',
        venue: data.venue,
        city: data.city,
        country: data.country,
        startTime: new Date(data.startTime),
        homeTeamId: data.homeTeamId,
        awayTeamId: data.awayTeamId,
      },
      include: {
        homeTeam: true,
        awayTeam: true,
      },
    });

    return NextResponse.json(match, { status: 201 });
  } catch (error) {
    console.error('Failed to create match:', error);
    return NextResponse.json({ error: 'Failed to create match' }, { status: 500 });
  }
}
