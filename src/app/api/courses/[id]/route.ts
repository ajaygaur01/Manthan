import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params;
    const courseId = parseInt(resolvedParams.id);
    const session = await getServerSession(authOptions);
    
    const course = await prisma.course.findUnique({
      where: { id: courseId },
      include: {
        chapters: {
          orderBy: {
            order: 'asc'
          }
        }
      }
    });
    
    if (!course) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }

    // Check if user owns this course
    let isOwned = false;
    if (session?.user?.email) {
      const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        include: {
          coursePurchases: {
            where: { courseId: courseId },
            select: { id: true }
          }
        }
      });
      
      if (user) {
        isOwned = user.coursePurchases.length > 0;
      }
    }

    const courseWithStatus = {
      ...course,
      isOwned,
      canAccess: course.isFree || isOwned
    };
    
    return NextResponse.json(courseWithStatus);
  } catch (error) {
    console.error('Error fetching course:', error);
    return NextResponse.json({ error: 'Failed to fetch course' }, { status: 500 });
  }
}
