import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// GET /api/coins - Get user's coin balance
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { coinBalance: true }
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({ coinBalance: user.coinBalance });
  } catch (error) {
    console.error('Error fetching coin balance:', error);
    return NextResponse.json({ error: 'Failed to fetch coin balance' }, { status: 500 });
  }
}

// POST /api/coins - Add coins to user (for testing or admin purposes)
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { amount } = await request.json();

    if (!amount || typeof amount !== 'number' || amount <= 0) {
      return NextResponse.json({ error: 'Invalid amount' }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const updatedUser = await prisma.user.update({
      where: { email: session.user.email },
      data: { coinBalance: { increment: amount } },
      select: { coinBalance: true }
    });

    return NextResponse.json({ 
      coinBalance: updatedUser.coinBalance,
      added: amount 
    });
  } catch (error) {
    console.error('Error adding coins:', error);
    return NextResponse.json({ error: 'Failed to add coins' }, { status: 500 });
  }
}
