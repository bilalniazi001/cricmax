// app/api/teams/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const teams = await prisma.team.findMany({
      orderBy: {
        name: 'asc',
      },
    });

    return NextResponse.json(teams);
  } catch (error) {
    console.error('Failed to fetch teams:', error);
    return NextResponse.json({ error: 'Failed to fetch teams' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    // Validate required fields
    if (!data.name || !data.shortCode || !data.country) {
      return NextResponse.json(
        { error: 'name, shortCode, and country are required' },
        { status: 400 }
      );
    }

    const team = await prisma.team.create({
      data: {
        name: data.name,
        shortCode: data.shortCode,
        country: data.country,
        logo: data.logo || null,
        iccRanking: data.iccRanking || null,
        records: data.records || null,
        yearlySchedule: data.yearlySchedule || null,
        previousMatches: data.previousMatches || null,
      },
    });

    return NextResponse.json(team, { status: 201 });
  } catch (error) {
    console.error('Failed to create team:', error);
    return NextResponse.json({ error: 'Failed to create team' }, { status: 500 });
  }
}
