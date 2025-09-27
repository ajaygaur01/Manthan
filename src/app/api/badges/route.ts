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

    return NextResponse.json({
      badges: user.badges.map(badge => ({
        id: badge.id,
        item: badge.item,
        isEquipped: badge.isEquipped,
        createdAt: badge.createdAt
      }))
    });
  } catch (error) {
    console.error('Badges API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { badgeId, isEquipped } = await request.json();

    if (!badgeId || typeof isEquipped !== 'boolean') {
      return NextResponse.json({ error: 'Badge ID and equipped status are required' }, { status: 400 });
    }

    // If equipping a badge, first unequip all other badges of the same type
    if (isEquipped) {
      const badge = await prisma.userBadge.findUnique({
        where: { id: badgeId },
        include: { item: true }
      });

      if (!badge) {
        return NextResponse.json({ error: 'Badge not found' }, { status: 404 });
      }

      // Unequip all badges of the same type
      await prisma.userBadge.updateMany({
        where: {
          userId: badge.userId,
          item: {
            type: badge.item.type
          }
        },
        data: {
          isEquipped: false
        }
      });
    }

    const updatedBadge = await prisma.userBadge.update({
      where: { id: badgeId },
      data: { isEquipped },
      include: {
        item: true
      }
    });

    return NextResponse.json({
      success: true,
      badge: {
        id: updatedBadge.id,
        item: updatedBadge.item,
        isEquipped: updatedBadge.isEquipped,
        createdAt: updatedBadge.createdAt
      }
    });

  } catch (error) {
    console.error('Badge update error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
