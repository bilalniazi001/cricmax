// GET list with ?format=TEST|ODI|T20 & ?type=Batsman|Bowler|All-rounder, POST create
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const FORMATS = ['TEST', 'ODI', 'T20'];
const TYPES = ['Batsman', 'Bowler', 'All-rounder'];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const format = searchParams.get('format');
    const type = searchParams.get('type');

    const where: { format?: string; type?: string } = {};
    if (format && FORMATS.includes(format.toUpperCase())) where.format = format.toUpperCase();
    if (type && TYPES.includes(type)) where.type = type;

    console.log('GET player rankings where:', where);
    const list = await prisma.playerRanking.findMany({
      where,
      orderBy: { rank: 'asc' },
    });
    console.log('Found player rankings:', list.length);
    return NextResponse.json(list);
  } catch (error) {
    console.error('Failed to fetch player rankings:', error);
    return NextResponse.json({ error: 'Failed to fetch player rankings' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    console.log('POST body:', body);
    const { rank, team, player, type, format, rating, careerBestRating } = body;

    if (rank == null || !team || !player || !type || !format) {
      return NextResponse.json(
        { error: 'rank, team, player, type, and format are required' },
        { status: 400 }
      );
    }
    const f = (format as string).toUpperCase();
    if (!FORMATS.includes(f)) {
      return NextResponse.json({ error: 'format must be TEST, ODI, or T20' }, { status: 400 });
    }
    if (!TYPES.includes(type as string)) {
      return NextResponse.json({ error: 'type must be Batsman, Bowler, or All-rounder' }, { status: 400 });
    }

    console.log('Creating player ranking:', { rank, team, player, type, f, rating, careerBestRating });
    const created = await prisma.playerRanking.create({
      data: {
        rank: Number(rank) || 0,
        team: String(team),
        player: String(player),
        type: String(type),
        format: f,
        rating: Number(rating) ?? 0,
        careerBestRating: careerBestRating != null ? Number(careerBestRating) : null,
      },
    });
    console.log('Created:', created);
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error('Failed to create player ranking:', error);
    return NextResponse.json({ error: 'Failed to create player ranking' }, { status: 500 });
  }
}
