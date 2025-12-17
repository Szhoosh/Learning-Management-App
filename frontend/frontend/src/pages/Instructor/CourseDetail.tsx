import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api/client';
import { Layout } from '../../components/Layout';
import { useAuth } from '../../context/AuthContext';
import type { Course, UpdateCourseDto } from '../../types';

import { Edit2, Save, X, Trash2 } from 'lucide-react';

export function InstructorCourseDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<UpdateCourseDto>({
    title: '',
    description: '',
    details: '',
    thumbnailURL: '',
  });

  useEffect(() => {
    if (!id) return;
    const fetchCourse = async () => {
      try {
        const res = await api.get<Course>(`/course/details/${id}`);
        const courseData = res.data;
        
        // If instructor relation is not loaded, try to fetch it separately or check instructorId
        // The backend might not include relations, so we handle both cases
        setCourse(courseData);
        setFormData({
          title: courseData.title,
          description: courseData.description,
          details: courseData.details,
          thumbnailURL: courseData.thumbnailURL,
        });
      } catch (err) {
        console.error(err);
        setError('Could not load course details.');
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [id]);

  // Check if the current user is the owner of the course
  // Handle both cases: when instructor relation is loaded or when only instructorId is available
  const isOwner = 
    course?.instructor?.id === user?.id || 
    course?.instructorId === user?.id ||
    (course as any)?.instructor?.id === user?.id;

  const handleChange = (field: keyof UpdateCourseDto, value: string) => {
    setFormData((prev:any) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    if (!id || !isOwner) return;
    setSaving(true);
    setError(null);
    try {
      await api.patch(`/course/${id}`, formData);
      const res = await api.get<Course>(`/course/details/${id}`);
      setCourse(res.data);
      setIsEditing(false);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update course');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!id || !isOwner) return;
    if (!confirm('Are you sure you want to delete this course? This action cannot be undone.')) {
      return;
    }
    setDeleting(true);
    try {
      await api.delete(`/course/${id}`);
      navigate('/instructor/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to delete course');
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="text-center py-12 text-gray-700">Loading...</div>
      </Layout>
    );
  }

  if (error && !course) {
    return (
      <Layout>
        <div className="text-center py-12 text-red-500">{error}</div>
      </Layout>
    );
  }

  if (!course) {
    return (
      <Layout>
        <div className="text-center py-12 text-gray-700">Course not found</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-4">
        <button
          className="text-blue-600 text-sm hover:underline flex items-center gap-1"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        {!isOwner && (
          <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 px-4 py-3 rounded">
            You can only edit courses that you created.
          </div>
        )}

        <div className="bg-white border rounded shadow-sm overflow-hidden">
          <div className="relative">
            {isEditing ? (
              <div className="h-64 bg-gray-100 flex items-center justify-center">
                <input
                  type="text"
                  value={formData.thumbnailURL}
                  onChange={(e) => handleChange('thumbnailURL', e.target.value)}
                  placeholder="Thumbnail URL"
                  className="w-full px-4 py-2 border rounded"
                />
              </div>
            ) : (
              <img
                src={course.thumbnailURL}
                alt={course.title}
                className="w-full h-64 object-cover"
              />
            )}
            {isOwner && (
              <div className="absolute top-4 right-4 flex gap-2">
                {!isEditing ? (
                  <>
                    <button
                      onClick={() => setIsEditing(true)}
                      className="bg-white px-3 py-2 rounded shadow-sm hover:bg-gray-50 flex items-center gap-2"
                    >
                      <Edit2 className="w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={handleDelete}
                      disabled={deleting}
                      className="bg-red-600 text-white px-3 py-2 rounded shadow-sm hover:bg-red-700 disabled:opacity-50 flex items-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      {deleting ? 'Deleting...' : 'Delete'}
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={handleSave}
                      disabled={saving}
                      className="bg-green-600 text-white px-3 py-2 rounded shadow-sm hover:bg-green-700 disabled:opacity-50 flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      {saving ? 'Saving...' : 'Save'}
                    </button>
                    <button
                      onClick={() => {
                        setIsEditing(false);
                        setFormData({
                          title: course.title,
                          description: course.description,
                          details: course.details,
                          thumbnailURL: course.thumbnailURL,
                        });
                        setError(null);
                      }}
                      className="bg-gray-600 text-white px-3 py-2 rounded shadow-sm hover:bg-gray-700 flex items-center gap-2"
                    >
                      <X className="w-4 h-4" />
                      Cancel
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          <div className="p-6 space-y-4">
            {isEditing ? (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Course Title
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleChange('title', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => handleChange('description', e.target.value)}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Details
                  </label>
                  <textarea
                    value={formData.details}
                    onChange={(e) => handleChange('details', e.target.value)}
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </>
            ) : (
              <>
                <h1 className="text-3xl font-bold text-gray-900">{course.title}</h1>
                <p className="text-gray-700 text-lg">{course.description}</p>
                <div className="text-gray-800">
                  <strong className="text-gray-900">Details:</strong>
                  <p className="mt-2 whitespace-pre-wrap">{course.details}</p>
                </div>
              </>
            )}

            {course.instructor && (
              <div className="pt-4 border-t">
                <p className="text-sm text-gray-600">
                  <strong>Instructor:</strong> {course.instructor.name}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white border rounded shadow-sm">
          <div className="px-6 py-4 border-b flex items-center justify-between">
            <h2 className="text-lg font-semibold text-black">Lessons</h2>
            {isOwner && (
              <button
                onClick={() => navigate(`/instructor/courses/${id}/lessons`)}
                className="text-blue-600 text-sm font-medium hover:underline"
              >
                Manage Lessons
              </button>
            )}
          </div>
          <div className="p-6">
            {course.lessons && course.lessons.length > 0 ? (
              <div className="space-y-3">
                {course.lessons.map((lesson:any) => (
                  <div key={lesson.id} className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{lesson.title}</div>
                    {lesson.description && (
                      <p className="text-sm text-gray-600 mt-1">{lesson.description}</p>
                    )}
                    {lesson.duration && (
                      <p className="text-xs text-gray-500 mt-1">{lesson.duration} minutes</p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-gray-600">No lessons yet.</div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

