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

    const { itemId, quantity = 1 } = await request.json();

    if (!itemId) {
      return NextResponse.json({ error: 'Item ID is required' }, { status: 400 });
    }

    if (quantity <= 0) {
      return NextResponse.json({ error: 'Quantity must be positive' }, { status: 400 });
    }

    // Get user and item in a transaction
    const result = await prisma.$transaction(async (tx) => {
      // Get user with current coin balance
      const user = await tx.user.findUnique({
        where: { email: session.user.email! },
        select: { id: true, coinBalance: true }
      });

      if (!user) {
        throw new Error('User not found');
      }

      // Get store item
      const item = await tx.storeItem.findUnique({
        where: { id: itemId, isActive: true }
      });

      if (!item) {
        throw new Error('Item not found or not available');
      }

      const totalCost = item.price * quantity;

      // Check if user has enough coins
      if (user.coinBalance < totalCost) {
        throw new Error('Insufficient coins');
      }

      // Check if user already owns this item
      const existingPurchase = await tx.userPurchase.findUnique({
        where: {
          userId_itemId: {
            userId: user.id,
            itemId: itemId
          }
        }
      });

      if (existingPurchase) {
        throw new Error('Item already purchased');
      }

      // Deduct coins and create purchase
      const updatedUser = await tx.user.update({
        where: { id: user.id },
        data: {
          coinBalance: {
            decrement: totalCost
          }
        }
      });

      const purchase = await tx.userPurchase.create({
        data: {
          userId: user.id,
          itemId: itemId,
          quantity,
          totalCost
        }
      });

      // Create user badge if it's a badge or title
      if (item.type === 'badge' || item.type === 'title') {
        await tx.userBadge.create({
          data: {
            userId: user.id,
            itemId: itemId,
            isEquipped: false
          }
        });
      }

      return {
        purchase,
        updatedUser,
        item
      };
    });

    return NextResponse.json({
      success: true,
      purchase: result.purchase,
      remainingCoins: result.updatedUser.coinBalance,
      item: result.item
    });

  } catch (error: any) {
    console.error('Purchase API error:', error);
    
    if (error.message === 'User not found') {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    if (error.message === 'Item not found or not available') {
      return NextResponse.json({ error: 'Item not found or not available' }, { status: 404 });
    }
    if (error.message === 'Insufficient coins') {
      return NextResponse.json({ error: 'Insufficient coins' }, { status: 400 });
    }
    if (error.message === 'Item already purchased') {
      return NextResponse.json({ error: 'Item already purchased' }, { status: 400 });
    }

    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
