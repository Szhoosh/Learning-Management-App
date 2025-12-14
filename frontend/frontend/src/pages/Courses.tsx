import { useState, useEffect } from 'react';
import { BookOpen, Filter, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';
import { Layout } from '../components/Layout';
import type { Course } from '../types';
import { useAuth } from '../context/AuthContext';

export function Courses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { user } = useAuth();
  const [enrolledIds, setEnrolledIds] = useState<Set<number>>(new Set());

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await api.get<Course[]>('/course/courses');
        setCourses(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  useEffect(() => {
    const fetchEnrolled = async () => {
      if (!user?.id || user.role !== 'student') {
        setEnrolledIds(new Set());
        return;
      }
      try {
        const res = await api.get<Course[]>(`/course/student/${user.id}`);
        setEnrolledIds(new Set(res.data.map((c) => c.id)));
      } catch (err) {
        console.error(err);
      }
    };
    fetchEnrolled();
  }, [user]);

  const filtered = courses.filter((c) =>
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const isStudent = user?.role === 'student';

  return (
    <Layout>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-semibold text-black">Courses</h1>
          <p className="text-sm text-black">Browse available courses</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <input
            className="pl-9 pr-3 py-2 border rounded w-64 text-black"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="text-black">Loading courses...</div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-black">
          <Filter className="h-10 w-10 mb-3" />
          No courses found
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((course) => (
            <div key={course.id} className="bg-white border rounded-lg overflow-hidden shadow-sm">
              <img
                src={course.thumbnailURL}
                alt={course.title}
                className="h-36 w-full object-cover"
              />
              <div className="p-4 space-y-2">
                <div className="flex items-center gap-2 text-sm text-black">
                  <BookOpen size={16} />
                  Course
                </div>
                <h3 className="text-lg font-semibold text-black">{course.title}</h3>
                <p className="text-sm text-black line-clamp-2">{course.description}</p>
                <button
                  className={`w-full rounded py-2 text-sm ${
                    isStudent && enrolledIds.has(course.id)
                      ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                  onClick={() => navigate(`/student/course/${course.id}`)}
                  disabled={isStudent && enrolledIds.has(course.id)}
                >
                  {isStudent && enrolledIds.has(course.id) ? 'Enrolled' : 'View details'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
}
