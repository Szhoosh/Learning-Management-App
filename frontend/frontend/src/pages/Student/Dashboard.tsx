import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Clock, TrendingUp } from 'lucide-react';
import { Layout } from '../../components/Layout';
import api from '../../api/client';
import type { Course } from '../../types';
import { useAuth } from '../../context/AuthContext';

export function Dashboard() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        if (!user?.id) {
          setCourses([]);
          return;
        }
        const res = await api.get<Course[]>(`/course/student/${user.id}`);
        setCourses(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, [user]);

  return (
    <Layout>
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Student Dashboard</h1>
          <p className="text-sm text-gray-700">Keep learning and track your progress</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard title="Available courses" value={courses.length} icon={<BookOpen />} />
          <StatCard title="Hours this week" value="0" icon={<Clock />} />
          <StatCard title="In progress" value="0" icon={<TrendingUp />} />
        </div>

        <div className="bg-white rounded border shadow-sm">
          <div className="px-4 py-3 border-b flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-800">Courses</h2>
          </div>
          {loading ? (
            <div className="p-4 text-gray-700">Loading...</div>
          ) : (
            <div className="divide-y">
              {courses.map((course) => (
                <div key={course.id} className="p-4 flex items-center justify-between">
                  <div>
                    <div className="font-medium text-gray-800">{course.title}</div>
                    <p className="text-sm text-gray-700 line-clamp-2">{course.description}</p>
                  </div>
                  <button
                    className="text-blue-600 text-sm font-medium"
                    onClick={() => navigate(`/student/course/${course.id}`)}
                  >
                    View
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

const StatCard = ({ title, value, icon }: { title: string; value: string | number; icon: React.ReactNode }) => (
  <div className="bg-white rounded border p-4 flex items-center gap-3 shadow-sm">
    <div className="p-2 rounded bg-blue-50 text-blue-700">{icon}</div>
    <div>
      <div className="text-sm text-gray-700">{title}</div>
      <div className="text-xl font-semibold text-gray-800">{value}</div>
    </div>
  </div>
);
