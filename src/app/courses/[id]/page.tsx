'use client';

import React from 'react';
import Link from 'next/link';

interface Chapter {
  id: number;
  title: string;
  description: string;
  order: number;
  questionType?: string;
  question?: string;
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

interface CoursePageProps {
  params: Promise<{
    id: string;
  }>;
}

const CoursePage: React.FC<CoursePageProps> = ({ params }) => {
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
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <Link 
              href="/courses" 
              className="text-gray-400 hover:text-white transition-colors"
            >
              ← Back to Courses
            </Link>
            <div className={`w-16 h-16 ${course.iconBg} rounded-lg flex items-center justify-center`}>
              <span className="text-3xl">{course.icon}</span>
            </div>
          </div>
          
          <div className="mt-6">
            <h1 className="text-4xl font-bold text-white mb-2">{course.title}</h1>
            <p className="text-gray-400 text-lg mb-4">{course.description || 'Master this course with hands-on practice'}</p>
            
            <div className="flex items-center space-x-6 text-gray-400">
              <span className="flex items-center space-x-1">
                <span className="text-yellow-400">★★★★★</span>
                <span>({course.rating})</span>
              </span>
              <span>{course.enrolled} enrolled</span>
              <span>{course.duration}</span>
              <span>{course.lessons} lessons</span>
            </div>
          </div>
        </div>
      </div>

      {/* Course Actions */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="flex gap-4 mb-8">
          <Link 
            href={`/courses/${course.id}/learn`}
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-8 rounded-lg transition-colors duration-300 flex items-center space-x-2"
          >
            <span>🚀</span>
            <span>Start Course</span>
          </Link>
          <button className="bg-gray-700 hover:bg-gray-600 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-300">
            📚 Add to Favorites
          </button>
        </div>
      </div>

      {/* Course Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-white mb-6">Course Curriculum</h2>
        
        <div className="space-y-4">
          {course.chapters.map((chapter, index) => (
            <div 
              key={chapter.id}
              className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:border-gray-600 transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-yellow-500 text-black rounded-full flex items-center justify-center font-bold text-sm">
                  {chapter.order}
                </div>
                <div className="flex-1">
                  <h3 className="text-white text-lg font-medium mb-2">{chapter.title}</h3>
                  <p className="text-gray-400 mb-3">{chapter.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span className="flex items-center space-x-1">
                      <span>📝</span>
                      <span>Lesson</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <span>{chapter.questionType === 'coding' ? '💻' : '❓'}</span>
                      <span>{chapter.questionType === 'coding' ? 'Coding Exercise' : 'Q&A'}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <span>⏱️</span>
                      <span>~15 min</span>
                    </span>
                  </div>
                </div>
                <Link 
                  href={`/courses/${course.id}/learn/${chapter.order}`}
                  className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm transition-colors duration-300"
                >
                  Start
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CoursePage;