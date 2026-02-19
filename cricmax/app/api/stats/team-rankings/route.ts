import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const FORMATS = ['TEST', 'ODI', 'T20'];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const format = searchParams.get('format');
    const where = format && FORMATS.includes(format.toUpperCase())
      ? { format: format.toUpperCase() }
      : {};
    console.log('GET team rankings where:', where);
    const list = await prisma.teamRanking.findMany({
      where,
      orderBy: { rank: 'asc' },
    });
    console.log('Found team rankings:', list.length);
    return NextResponse.json(list);
  } catch (error) {
    console.error('Failed to fetch team rankings:', error);
    return NextResponse.json({ error: 'Failed to fetch team rankings' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    console.log('POST body:', body);
    const { name, rank, matches, format, points, rating } = body;
    if (!name || rank == null || !format) {
      return NextResponse.json(
        { error: 'name, rank, and format are required' },
        { status: 400 }
      );
    }
    const f = (format as string).toUpperCase();
    if (!FORMATS.includes(f)) {
      return NextResponse.json({ error: 'format must be TEST, ODI, or T20' }, { status: 400 });
    }
    console.log('Creating team ranking:', { name, rank, matches, f, points, rating });
    const created = await prisma.teamRanking.create({
      data: {
        name: String(name),
        rank: Number(rank) || 0,
        matches: Number(matches) ?? 0,
        format: f,
        points: Number(points) ?? 0,
        rating: Number(rating) ?? 0,
      },
    });
    console.log('Created:', created);
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error('Failed to create team ranking:', error);
    return NextResponse.json({ error: 'Failed to create team ranking' }, { status: 500 });
  }
}
