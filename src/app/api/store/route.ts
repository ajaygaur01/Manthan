import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');
    const rarity = searchParams.get('rarity');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const skip = (page - 1) * limit;

    const where: any = {
      isActive: true
    };

    if (type) {
      where.type = type;
    }

    if (rarity) {
      where.rarity = rarity;
    }

    const [items, total] = await Promise.all([
      prisma.storeItem.findMany({
        where,
        skip,
        take: limit,
        orderBy: [
          { rarity: 'asc' },
          { price: 'asc' }
        ]
      }),
      prisma.storeItem.count({ where })
    ]);

    return NextResponse.json({
      items,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Store API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
