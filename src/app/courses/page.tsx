'use client';
// CourseCatalog.js
import React from 'react';
import Link from 'next/link';

interface CourseCardProps {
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
  price?: number;
  isFree: boolean;
  isOwned: boolean;
  canAccess: boolean;
}

const CourseCard = ({ 
  id,
  title, 
  type, 
  lessons, 
  rating, 
  enrolled, 
  duration, 
  lastUpdated, 
  icon, 
  iconBg,
  price,
  isFree,
  isOwned,
  canAccess
}: CourseCardProps) => {
  return (
    <Link href={`/courses/${id}`}>
      <div className="bg-gray-800 bg-opacity-90 border border-gray-700 rounded-lg p-6 hover:border-gray-600 transition-all duration-300 hover:transform hover:scale-[1.02] hover:shadow-2xl group backdrop-blur-sm cursor-pointer">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-white text-lg font-medium mb-3 group-hover:text-yellow-400 transition-colors">
            {title}
          </h3>
          
          <div className="flex items-center space-x-2 text-gray-400 text-sm mb-3">
            <span className="bg-gray-700 px-2 py-1 rounded text-xs">{type}</span>
            <span>{lessons} lessons</span>
            {isOwned && (
              <span className="bg-green-600 text-white px-2 py-1 rounded text-xs font-bold">
                ✓ PURCHASED
              </span>
            )}
            {isFree && !isOwned && (
              <span className="bg-blue-600 text-white px-2 py-1 rounded text-xs font-bold">
                FREE
              </span>
            )}
          </div>
          
          {/* Rating */}
          <div className="flex items-center space-x-2 mb-4">
            <div className="flex text-yellow-400 text-sm">
              ★★★★★
            </div>
            <span className="text-gray-400 text-sm">({rating})</span>
          </div>
          
          {/* Stats */}
          <div className="flex items-center space-x-6 text-gray-400 text-sm mb-2">
            <span className="flex items-center space-x-1">
              <span className="text-gray-500">👥</span>
              <span>{enrolled} enrolled</span>
            </span>
            <span className="flex items-center space-x-1">
              <span className="text-gray-500">⏱</span>
              <span>{duration}</span>
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="text-gray-500 text-sm italic">
              Last updated: {lastUpdated}
            </div>
            {price && !isFree && !isOwned && (
              <div className="text-cyan-400 font-bold text-lg">
                {price} 💰
              </div>
            )}
          </div>
        </div>
        
        {/* Icon */}
        <div className={`w-12 h-12 ${iconBg} rounded-lg flex items-center justify-center flex-shrink-0 ml-4 group-hover:scale-110 transition-transform shadow-lg`}>
          <span className="text-2xl">{icon}</span>
        </div>
      </div>
      </div>
    </Link>
  );
};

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
  price?: number;
  isFree: boolean;
  isOwned: boolean;
  canAccess: boolean;
}

const CourseCatalog = () => {
  const [courses, setCourses] = React.useState<Course[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch('/api/courses');
        if (response.ok) {
          const coursesData = await response.json();
          setCourses(coursesData);
        }
      } catch (error) {
        console.error('Error fetching courses:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 p-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-white mb-4">Course Catalog</h1>
        <p className="text-gray-400 text-xl">Every course and project that Boot.dev offers</p>
      </div>
      
      {/* Filter Tags */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {['Python', 'Go', 'TypeScript', 'JavaScript', 'SQL', 'C'].map((tag) => (
          <button 
            key={tag}
            className="px-4 py-2 bg-gray-800 border border-gray-600 rounded-full text-gray-300 hover:border-yellow-400 hover:text-yellow-400 transition-all duration-300"
          >
            {tag}
          </button>
        ))}
      </div>
      
      {/* Search Bar */}
      <div className="max-w-4xl mx-auto mb-12">
        <input
          type="text"
          placeholder="Search courses..."
          className="w-full px-6 py-4 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-all"
        />
      </div>
      
      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {loading ? (
          <div className="col-span-full text-center text-white text-xl">Loading courses...</div>
        ) : (
          courses.map((course) => (
            <CourseCard key={course.id} {...course} />
          ))
        )}
      </div>
    </div>
  );
};

export default CourseCatalog;