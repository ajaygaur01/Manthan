import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    const courses = await prisma.course.findMany({
      include: {
        chapters: {
          orderBy: {
            order: 'asc'
          }
        }
      }
    });

    // If user is authenticated, check which courses they own
    let ownedCourseIds: number[] = [];
    if (session?.user?.email) {
      const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        include: {
          coursePurchases: {
            select: { courseId: true }
          }
        }
      });
      
      if (user) {
        ownedCourseIds = user.coursePurchases.map(p => p.courseId);
      }
    }

    // Add purchase status to each course
    const coursesWithStatus = courses.map(course => ({
      ...course,
      isOwned: ownedCourseIds.includes(course.id),
      canAccess: course.isFree || ownedCourseIds.includes(course.id)
    }));
    
    return NextResponse.json(coursesWithStatus);
  } catch (error) {
    console.error('Error fetching courses:', error);
    return NextResponse.json({ error: 'Failed to fetch courses' }, { status: 500 });
  }
}
