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
        coursePurchases: {
          include: {
            course: true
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
      courses: user.coursePurchases.map(purchase => ({
        id: purchase.id,
        course: purchase.course,
        price: purchase.price,
        purchasedAt: purchase.createdAt
      }))
    });
  } catch (error) {
    console.error('Owned courses API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
