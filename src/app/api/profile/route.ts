import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: {
        badges: {
          include: {
            item: true
          }
        },
        purchases: {
          include: {
            item: true
          },
          orderBy: {
            createdAt: 'desc'
          }
        }
      }
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Calculate total coins earned from purchases
    const totalSpent = user.purchases.reduce((sum, purchase) => sum + purchase.totalCost, 0);

    return NextResponse.json({
      id: user.id,
      name: user.name,
      email: user.email,
      image: user.image,
      coinBalance: user.coinBalance,
      totalSpent,
      badges: user.badges.map(badge => ({
        id: badge.id,
        item: badge.item,
        isEquipped: badge.isEquipped,
        createdAt: badge.createdAt
      })),
      purchases: user.purchases.map(purchase => ({
        id: purchase.id,
        item: purchase.item,
        quantity: purchase.quantity,
        totalCost: purchase.totalCost,
        createdAt: purchase.createdAt
      })),
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    });
  } catch (error) {
    console.error('Profile API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { name, image } = await request.json();

    const user = await prisma.user.update({
      where: { email: session.user.email },
      data: {
        name: name || undefined,
        image: image || undefined
      }
    });

    return NextResponse.json({
      id: user.id,
      name: user.name,
      email: user.email,
      image: user.image,
      coinBalance: user.coinBalance
    });
  } catch (error) {
    console.error('Profile update error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
