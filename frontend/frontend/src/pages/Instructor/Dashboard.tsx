import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/client';
import { Layout } from '../../components/Layout';
import { useAuth } from '../../context/AuthContext';
import type { Course } from '../../types';

export default function InstructorDashboard() {
  const { user } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        if (user?.id) {
          const res = await api.get<Course[]>(`/course/instructor/${user.id}`);
          setCourses(res.data);
        } else {
          setCourses([]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  return (
    <Layout>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-black">Instructor Dashboard</h1>
            <p className="text-sm text-black">Create and manage your courses</p>
          </div>
          <button
            className="bg-blue-600 text- rounded px-4 py-2 text-sm font-medium hover:bg-blue-700"
            onClick={() => navigate('/instructor/courses/create')}
          >
            Create course
          </button>
        </div>

        <div className="bg-white border rounded shadow-sm">
          <div className="px-4 py-3 border-b flex items-center justify-between">
            <h2 className="text-lg font-semibold text-black">Courses</h2>
            <span className="text-sm text-black">{courses.length} total</span>
          </div>
          {loading ? (
            <div className="p-4 text-black">Loading...</div>
          ) : (
            <div className="divide-y">
              {courses.map((course) => (
                <div key={course.id} className="p-4 flex items-center justify-between">
                  <div>
                    <div className="font-medium text-black">{course.title}</div>
                    <p className="text-sm text-black line-clamp-2">{course.description}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      className="text-sm text-white-900 underline"
                      onClick={() => navigate(`/instructor/courses/${course.id}/lessons`)}
                    >
                      Manage lessons
                    </button>
                    <button
                      className="text-blue-600 text-sm font-medium hover:underline"
                      onClick={() => navigate(`/instructor/courses/${course.id}`)}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
              {courses.length === 0 && <div className="p-4 text-black">No courses yet.</div>}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
