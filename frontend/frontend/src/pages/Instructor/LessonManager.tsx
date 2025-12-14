import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../api/client';
import { Layout } from '../../components/Layout';
import type { Lesson } from '../../types';

export const LessonManager = () => {
  const { id } = useParams<{ id: string }>();
  const courseId = Number(id);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [form, setForm] = useState<Partial<Lesson>>({ title: '', description: '' });
  const [uploadingPdf, setUploadingPdf] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    if (!courseId) return;
    setLoading(true);
    try {
      const res = await api.get<Lesson[]>(`/course/${courseId}/lessons`);
      setLessons(res.data);
    } catch (err) {
      setLessons([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId]);

  const create = async () => {
    if (!courseId || !form.title) return;
    setSaving(true);
    try {
      await api.post('/lesson', {
        title: form.title,
        description: form.description,
        duration: form.duration,
        videoUrl: form.videoUrl,
        pdfUrl: form.pdfUrl,
        courseId,
      });
      setForm({ title: '', description: '' });
      await load();
    } finally {
      setSaving(false);
    }
  };

  const uploadPdf = async (lessonId: string, file: File) => {
    setUploadingPdf(lessonId);
    try {
      console.log('Uploading PDF for lesson:', lessonId, 'File:', file.name);
      const formData = new FormData();
      formData.append('pdf', file);
      const response = await api.post(`/lesson/${lessonId}/upload-pdf`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      console.log('Upload response:', response.data);
      await load();
      alert('PDF uploaded successfully!');
    } catch (err: any) {
      console.error('Upload failed:', err);
      console.error('Error response:', err.response?.data);
      alert(`Failed to upload PDF: ${err.response?.data?.message || err.message}`);
    } finally {
      setUploadingPdf(null);
    }
  };

  const remove = async (lessonId: string) => {
    await api.delete(`/lesson/${lessonId}`);
    await load();
  };

  return (
    <Layout>
      <div className="space-y-4 max-w-3xl">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Manage Lessons</h1>
          <p className="text-sm text-gray-600">Course ID: {courseId}</p>
        </div>

        <div className="bg-white border rounded shadow-sm p-4 space-y-3">
          <h2 className="text-lg font-semibold">Add lesson</h2>
          <input
            className="border rounded px-3 py-2 w-full"
            placeholder="Title"
            value={form.title || ''}
            onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
          />
          <textarea
            className="border rounded px-3 py-2 w-full"
            placeholder="Description"
            value={form.description || ''}
            onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
          />
          <input
            type="number"
            className="border rounded px-3 py-2 w-full"
            placeholder="Duration (minutes)"
            value={form.duration || ''}
            onChange={(e) => setForm((p) => ({ ...p, duration: Number(e.target.value) }))}
          />
          <input
            className="border rounded px-3 py-2 w-full"
            placeholder="Video URL"
            value={form.videoUrl || ''}
            onChange={(e) => setForm((p) => ({ ...p, videoUrl: e.target.value }))}
          />
          <input
            className="border rounded px-3 py-2 w-full"
            placeholder="PDF URL (optional)"
            value={form.pdfUrl || ''}
            onChange={(e) => setForm((p) => ({ ...p, pdfUrl: e.target.value }))}
          />
          <button
            className="bg-blue-600 text-white rounded px-4 py-2 text-sm font-medium hover:bg-blue-700 disabled:opacity-70"
            onClick={create}
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Create lesson'}
          </button>
        </div>

        <div className="bg-white border rounded shadow-sm">
          <div className="px-4 py-3 border-b flex items-center justify-between">
            <h2 className="text-lg font-semibold">Lessons</h2>
          </div>
          {loading ? (
            <div className="p-4 text-gray-700">Loading...</div>
          ) : lessons.length === 0 ? (
            <div className="p-4 text-gray-600">No lessons yet.</div>
          ) : (
            <div className="divide-y">
              {lessons.map((lesson) => (
                <div key={lesson.id} className="p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">{lesson.title}</div>
                      <p className="text-sm text-gray-600">{lesson.description}</p>
                    </div>
                    <div className="flex gap-2">
                      {lesson.pdfUrl && (
                        <button
                          className="text-blue-600 text-sm underline hover:text-blue-800"
                          onClick={() => window.open(lesson.pdfUrl.startsWith('http') ? lesson.pdfUrl : `http://localhost:3001${lesson.pdfUrl}`, '_blank')}
                        >
                          📄 Open PDF
                        </button>
                      )}
                      <button
                        className="text-red-600 text-sm"
                        onClick={() => remove(lesson.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) uploadPdf(lesson.id, file);
                      }}
                      className="text-sm"
                      disabled={uploadingPdf === lesson.id}
                    />
                    {uploadingPdf === lesson.id && (
                      <span className="text-sm text-gray-600">Uploading...</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};




