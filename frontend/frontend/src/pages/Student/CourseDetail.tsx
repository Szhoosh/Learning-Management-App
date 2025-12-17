import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api/client';
import { Layout } from '../../components/Layout';
import type { Course, Lesson } from '../../types';
import { useAuth } from '../../context/AuthContext';

export function CourseDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [course, setCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [enrolling, setEnrolling] = useState(false);
  const [enrolled, setEnrolled] = useState(false);

  useEffect(() => {
    if (!id) return;
    const fetchData = async () => {
      try {
        const [courseRes, lessonsRes] = await Promise.all([
          api.get<Course>(`/course/details/${id}`),
          api.get<Lesson[]>(`/course/${id}/lessons`).catch(() => ({ data: [] as Lesson[] })), // backend may not support yet
        ]);
        setCourse(courseRes.data);
        const alreadyFromCourse = courseRes.data.students?.some((s:any) => s.id === user?.id) ?? false;
        // Fallback: check enrolled list in case students relation isn't returned
        let already = alreadyFromCourse;
        if (!already && user?.id) {
          try {
            const enrolledRes = await api.get<Course[]>(`/course/student/${user.id}`);
            already = enrolledRes.data.some((c) => c.id === Number(id));
          } catch (err) {
            // ignore fallback failure
          }
        }
        setEnrolled(already);
        setLessons(lessonsRes.data || []);
      } catch (err) {
        console.error(err);
        setError('Could not load course details.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const enroll = async () => {
    if (!id || !user || enrolled) return;
    setEnrolling(true);
    try {
      await api.post(`/course/${id}/enroll`, { studentId: user.id });
      setEnrolled(true);
      // refresh course to reflect enrollment state
      try {
        const refreshed = await api.get<Course>(`/course/details/${id}`);
        setCourse(refreshed.data);
      } catch (_err) {
        // ignore
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to enroll');
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) return <div className="text-center py-12 text-black">Loading...</div>;
  if (error) return <div className="text-center py-12 text-red-500">{error}</div>;
  if (!course) return <div className="text-center py-12 text-black">Course not found</div>;

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-4">
        <button className="text-blue-600 text-sm" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <div className="bg-white border rounded shadow-sm overflow-hidden">
          <img
            src={course.thumbnailURL}
            alt={course.title}
            className="w-full h-64 object-cover"
          />
          <div className="p-5 space-y-3">
            <h1 className="text-2xl font-bold text-black">{course.title}</h1>
            <p className="text-gray-700">{course.description}</p>
            <div className="text-gray-800">
              <strong>Details:</strong> {course.details}
            </div>
            <button
              className="w-full bg-blue-600 text-white rounded py-2 font-medium hover:bg-blue-700 disabled:opacity-70"
              onClick={enroll}
              disabled={enrolling || enrolled}
            >
              {enrolled ? 'Enrolled' : enrolling ? 'Enrolling...' : 'Enroll Now'}
            </button>
          </div>
        </div>

        <div className="bg-white border rounded shadow-sm">
          <div className="px-4 py-3 border-b">
            <h2 className="text-lg font-semibold text-black">Lessons</h2>
          </div>
          {lessons.length === 0 ? (
            <div className="p-4 text-gray-600">No lessons yet.</div>
          ) : (
            <div className="divide-y">
              {lessons.map((lesson) => (
                <div key={lesson.id} className="p-4 space-y-2">
                  <div>
                    <div className="font-medium">{lesson.title}</div>
                    <p className="text-sm text-gray-600">{lesson.description}</p>
                    {lesson.duration && <p className="text-xs text-gray-500 mt-1">{lesson.duration} minutes</p>}
                  </div>
                  {lesson.pdfUrl && (
                    <button
                      onClick={() => window.open(lesson.pdfUrl.startsWith('http') ? lesson.pdfUrl : `http://localhost:3001${lesson.pdfUrl}`, '_blank')}
                      className="text-blue-600 text-sm underline hover:text-blue-800"
                    >
                      📄 Open PDF
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
