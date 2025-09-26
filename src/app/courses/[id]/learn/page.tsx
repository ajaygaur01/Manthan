'use client';

import React from 'react';
import Link from 'next/link';

interface Chapter {
  id: number;
  title: string;
  description: string;
  order: number;
  codingProblem?: string;
  solution?: string;
}

interface Course {
  id: number;
  title: string;
  type: string;
  lessons: number;
  rating: string;
  enrolled: string;
  duration: string;
  lastUpdated: string;
  icon: string;
  iconBg: string;
  description?: string;
  chapters: Chapter[];
}

interface CourseLearnPageProps {
  params: Promise<{
    id: string;
  }>;
}

const CourseLearnPage: React.FC<CourseLearnPageProps> = ({ params }) => {
  const [course, setCourse] = React.useState<Course | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchCourse = async () => {
      try {
        const resolvedParams = await params;
        const response = await fetch(`/api/courses/${resolvedParams.id}`);
        if (response.ok) {
          const courseData = await response.json();
          setCourse(courseData);
        }
      } catch (error) {
        console.error('Error fetching course:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [params]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Course not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <Link 
              href={`/courses/${course.id}`} 
              className="text-gray-400 hover:text-white transition-colors"
            >
              ← Back to Course Overview
            </Link>
            <div className={`w-12 h-12 ${course.iconBg} rounded-lg flex items-center justify-center`}>
              <span className="text-2xl">{course.icon}</span>
            </div>
          </div>
          
          <div className="mt-4">
            <h1 className="text-3xl font-bold text-white mb-2">{course.title}</h1>
            <p className="text-gray-400">Start your learning journey</p>
          </div>
        </div>
      </div>

      {/* Course Progress */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-white font-medium">Progress: 0%</div>
              <div className="w-64 bg-gray-700 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{width: '0%'}}></div>
              </div>
            </div>
            <div className="text-gray-400 text-sm">
              0 of {course.chapters.length} chapters completed
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-gray-800 rounded-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Welcome to {course.title}!</h2>
              <p className="text-gray-400 mb-6">{course.description}</p>
              
              <div className="bg-gray-700 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold text-white mb-3">What you'll learn:</h3>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center space-x-2">
                    <span className="text-green-400">✓</span>
                    <span>Master the fundamentals</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-green-400">✓</span>
                    <span>Build practical projects</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-green-400">✓</span>
                    <span>Solve coding challenges</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-green-400">✓</span>
                    <span>Get hands-on experience</span>
                  </li>
                </ul>
              </div>

              <div className="flex gap-4">
                <Link 
                  href={`/courses/${course.id}/learn/${course.chapters[0]?.order || 1}`}
                  className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-6 rounded-lg transition-colors duration-300"
                >
                  Start First Chapter
                </Link>
                <button className="bg-gray-700 hover:bg-gray-600 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-300">
                  Preview Course
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800 rounded-lg p-6 sticky top-8">
              <h3 className="text-lg font-semibold text-white mb-4">Course Chapters</h3>
              <div className="space-y-2">
                {course.chapters.map((chapter, index) => (
                  <Link
                    key={chapter.id}
                    href={`/courses/${course.id}/learn/${chapter.order}`}
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700 transition-colors duration-300 group"
                  >
                    <div className="w-8 h-8 bg-gray-600 group-hover:bg-yellow-500 text-gray-400 group-hover:text-black rounded-full flex items-center justify-center text-sm font-bold transition-colors duration-300">
                      {chapter.order}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium truncate">{chapter.title}</p>
                      <p className="text-gray-400 text-xs truncate">{chapter.description}</p>
                    </div>
                    <div className="text-gray-500 text-xs">15m</div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseLearnPage;
