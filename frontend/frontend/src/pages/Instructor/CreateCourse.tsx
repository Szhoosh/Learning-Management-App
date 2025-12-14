import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/client';
import { Layout } from '../../components/Layout';
import { useAuth } from '../../context/AuthContext';
import type { CreateCourseDto } from '../../types';

export function CreateCoursePage() {
  const [form, setForm] = useState<CreateCourseDto>({
    title: '',
    description: '',
    details: '',
    thumbnailURL: '',
    instructorId: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleChange = (field: keyof CreateCourseDto, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!user || user.role !== 'instructor') {
      setError('Only instructors can create courses.');
      return;
    }
    if (!form.title || !form.description || !form.details || !form.thumbnailURL) {
      setError('Please fill in all fields.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await api.post('/course/create', {
        ...form,
        instructorId: user.id,
      });
      navigate('/courses');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create course');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-3xl space-y-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Create Course</h1>
          <p className="text-sm text-gray-600">Share your knowledge with students</p>
        </div>

        <div className="bg-gray-900 border rounded shadow-sm p-4 space-y-3">
          <InputField
            label="Title"
            value={form.title}
            onChange={(v) => handleChange('title', v)}
          />
          <InputField
            label="Description"
            value={form.description}
            onChange={(v) => handleChange('description', v)}
            textarea
          />
          <InputField
            label="Details"
            value={form.details}
            onChange={(v) => handleChange('details', v)}
            textarea
          />
          <InputField
            label="Thumbnail URL"
            value={form.thumbnailURL}
            onChange={(v) => handleChange('thumbnailURL', v)}
          />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-blue-600 text-white rounded py-2 font-medium hover:bg-blue-700 disabled:opacity-70"
          >
            {loading ? 'Creating...' : 'Create Course'}
          </button>
        </div>
      </div>
    </Layout>
  );
}

const InputField = ({
  label,
  value,
  onChange,
  textarea,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  textarea?: boolean;
}) => (
  <label className="flex flex-col gap-1 text-sm text-gray-200">
    {label}
    {textarea ? (
      <textarea
        className="border rounded px-3 py-2 focus:outline-none focus:ring text-white bg-gray-800"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    ) : (
      <input
        className="border rounded px-3 py-2 focus:outline-none focus:ring text-white bg-gray-800"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    )}
  </label>
);
