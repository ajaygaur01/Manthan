import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// POST /api/coins/award - Award coins for completing a chapter correctly
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { courseId, chapterId, isCorrect } = await request.json();

    if (!courseId || !chapterId || typeof isCorrect !== 'boolean') {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Only award coins for correct answers
    if (!isCorrect) {
      return NextResponse.json({ 
        coinBalance: 0, 
        awarded: 0, 
        message: 'No coins awarded for incorrect answer' 
      });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Check if user has already completed this chapter to prevent duplicate rewards
    const existingProgress = await prisma.userProgress.findUnique({
      where: {
        userId_chapterId: {
          userId: user.id,
          chapterId: chapterId
        }
      }
    });

    // If already completed, don't award coins again
    if (existingProgress?.completed) {
      return NextResponse.json({ 
        coinBalance: user.coinBalance, 
        awarded: 0, 
        message: 'Chapter already completed, no additional coins awarded' 
      });
    }

    // Award 1 coin for correct answer
    const coinReward = 1;
    
    const updatedUser = await prisma.user.update({
      where: { email: session.user.email },
      data: { coinBalance: { increment: coinReward } },
      select: { coinBalance: true }
    });

    // Update or create user progress
    await prisma.userProgress.upsert({
      where: {
        userId_chapterId: {
          userId: user.id,
          chapterId: chapterId
        }
      },
      update: {
        completed: true,
        score: 100,
        attempts: { increment: 1 },
        lastAttempt: new Date()
      },
      create: {
        userId: user.id,
        courseId: courseId,
        chapterId: chapterId,
        completed: true,
        score: 100,
        attempts: 1
      }
    });

    return NextResponse.json({ 
      coinBalance: updatedUser.coinBalance, 
      awarded: coinReward,
      message: `🎉 Congratulations! You earned ${coinReward} coin for completing this chapter!`
    });
  } catch (error) {
    console.error('Error awarding coins:', error);
    return NextResponse.json({ error: 'Failed to award coins' }, { status: 500 });
  }
}
