import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('query') ?? '';
  const rows = await prisma.activity.findMany({
    where: q ? { OR: [ { title: { contains: q, mode: 'insensitive' } }, { body: { contains: q, mode: 'insensitive' } } ] } : {},
    orderBy: { occurredAt: 'desc' },
    take: 50,
  });
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  const header = (req.headers.get('x-prm-secret') ?? '').trim();
  if (!process.env.PRM_WRITE_SECRET || header !== process.env.PRM_WRITE_SECRET) {
    return NextResponse.json({ error: 'Writes disabled' }, { status: 403 });
  }
  const body = await req.json();
  const created = await prisma.activity.create({ data: {
    title: String(body.title),
    occurredAt: new Date(body.occurredAt),
    location: body.location ?? null,
    body: body.body ?? null,
  }});
  return NextResponse.json(created, { status: 201 });
}
