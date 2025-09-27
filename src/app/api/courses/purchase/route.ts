import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { courseId } = await request.json();

    if (!courseId) {
      return NextResponse.json({ error: 'Course ID is required' }, { status: 400 });
    }

    // Get user and course in a transaction
    const result = await prisma.$transaction(async (tx) => {
      // Get user with current coin balance
      const user = await tx.user.findUnique({
        where: { email: session.user.email! },
        select: { id: true, coinBalance: true }
      });

      if (!user) {
        throw new Error('User not found');
      }

      // Get course details
      const course = await tx.course.findUnique({
        where: { id: parseInt(courseId) }
      });

      if (!course) {
        throw new Error('Course not found');
      }

      // Check if course is free
      if (course.isFree || course.price === null) {
        throw new Error('Course is free, no purchase needed');
      }

      // Check if user already owns this course
      const existingPurchase = await tx.coursePurchase.findUnique({
        where: {
          userId_courseId: {
            userId: user.id,
            courseId: course.id
          }
        }
      });

      if (existingPurchase) {
        throw new Error('Course already purchased');
      }

      // Check if user has enough coins
      if (user.coinBalance < course.price) {
        throw new Error('Insufficient coins');
      }

      // Deduct coins and create purchase
      const updatedUser = await tx.user.update({
        where: { id: user.id },
        data: {
          coinBalance: {
            decrement: course.price
          }
        }
      });

      const purchase = await tx.coursePurchase.create({
        data: {
          userId: user.id,
          courseId: course.id,
          price: course.price
        }
      });

      return {
        purchase,
        updatedUser,
        course
      };
    });

    return NextResponse.json({
      success: true,
      purchase: result.purchase,
      remainingCoins: result.updatedUser.coinBalance,
      course: result.course
    });

  } catch (error: any) {
    console.error('Course purchase API error:', error);
    
    if (error.message === 'User not found') {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    if (error.message === 'Course not found') {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }
    if (error.message === 'Course is free, no purchase needed') {
      return NextResponse.json({ error: 'Course is free, no purchase needed' }, { status: 400 });
    }
    if (error.message === 'Course already purchased') {
      return NextResponse.json({ error: 'Course already purchased' }, { status: 400 });
    }
    if (error.message === 'Insufficient coins') {
      return NextResponse.json({ error: 'Insufficient coins' }, { status: 400 });
    }

    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
