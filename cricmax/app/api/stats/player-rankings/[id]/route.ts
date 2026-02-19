import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const FORMATS = ['TEST', 'ODI', 'T20'];
const TYPES = ['Batsman', 'Bowler', 'All-rounder'];

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const row = await prisma.playerRanking.findUnique({ where: { id } });
    if (!row) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(row);
  } catch (error) {
    console.error('Failed to fetch player ranking:', error);
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { rank, team, player, type, format, rating, careerBestRating } = body;

    const updateData: Record<string, unknown> = {};
    if (rank !== undefined) updateData.rank = Number(rank);
    if (team !== undefined) updateData.team = String(team);
    if (player !== undefined) updateData.player = String(player);
    if (type !== undefined) {
      if (!TYPES.includes(type as string)) return NextResponse.json({ error: 'Invalid type' }, { status: 400 });
      updateData.type = type;
    }
    if (format !== undefined) {
      const f = (format as string).toUpperCase();
      if (!FORMATS.includes(f)) return NextResponse.json({ error: 'Invalid format' }, { status: 400 });
      updateData.format = f;
    }
    if (rating !== undefined) updateData.rating = Number(rating);
    if (careerBestRating !== undefined) updateData.careerBestRating = careerBestRating == null ? null : Number(careerBestRating);

    const updated = await prisma.playerRanking.update({
      where: { id },
      data: updateData,
    });
    return NextResponse.json(updated);
  } catch (error) {
    console.error('Failed to update player ranking:', error);
    return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.playerRanking.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to delete player ranking:', error);
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
  }
}
