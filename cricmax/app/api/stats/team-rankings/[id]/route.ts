import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const FORMATS = ['TEST', 'ODI', 'T20'];

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const row = await prisma.teamRanking.findUnique({ where: { id } });
    if (!row) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(row);
  } catch (error) {
    console.error('Failed to fetch team ranking:', error);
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
    const { name, rank, matches, format, points, rating } = body;

    const updateData: Record<string, unknown> = {};
    if (name !== undefined) updateData.name = String(name);
    if (rank !== undefined) updateData.rank = Number(rank);
    if (matches !== undefined) updateData.matches = Number(matches);
    if (format !== undefined) {
      const f = (format as string).toUpperCase();
      if (!FORMATS.includes(f)) return NextResponse.json({ error: 'Invalid format' }, { status: 400 });
      updateData.format = f;
    }
    if (points !== undefined) updateData.points = Number(points);
    if (rating !== undefined) updateData.rating = Number(rating);

    const updated = await prisma.teamRanking.update({
      where: { id },
      data: updateData,
    });
    return NextResponse.json(updated);
  } catch (error) {
    console.error('Failed to update team ranking:', error);
    return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.teamRanking.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to delete team ranking:', error);
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
  }
}
