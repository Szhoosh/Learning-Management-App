import { useEffect, useState } from 'react';
import api from '../api/client';
import { Layout } from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import type { UpdateProfileDto, User } from '../types';

export function Profile() {
  const { user, refreshUser } = useAuth();
  const [profile, setProfile] = useState<User | null>(null);
  const [form, setForm] = useState<UpdateProfileDto>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      if (!user?.id) {
        setLoading(false);
        return;
      }
      try {
        const res = await api.get<User>(`/user/profile/${user.id}`);
        setProfile(res.data);
        setForm({ name: res.data.name });
      } catch (err) {
        setError('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);

  const save = async () => {
    if (!user?.id) return;
    setSaving(true);
    setError(null);
    try {
      await api.patch(`/user/profile/${user.id}`, form);
      await refreshUser();
      alert('Profile updated');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-6">Loading profile...</div>;
  if (!profile) return <div className="p-6">No profile found</div>;

  return (
    <Layout>
      <div className="max-w-3xl space-y-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Profile</h1>
          <p className="text-sm text-gray-600">Manage your account details</p>
        </div>

        <div className="bg-white border rounded shadow-sm p-4 space-y-3">
          <Field label="ID" value={profile.id} disabled />

          {/* Name field -> text is white */}
          <Field
            label="Name"
            value={form.name || ''}
            onChange={(v) => setForm((p:any) => ({ ...p, name: v }))}
            whiteText
          />

          <Field label="Role" value={profile.role} disabled />

          <Field
            label="New Password"
            type="password"
            placeholder="Leave blank to keep current"
            value={form.password || ''}
            onChange={(v) => setForm((p:any) => ({ ...p, password: v }))}
          />

          {error && <p className="text-sm text-red-600">{error}</p>}
          <div className="flex gap-2">
            <button
              className="bg-blue-600 text-white rounded px-4 py-2 text-sm font-medium hover:bg-blue-700 disabled:opacity-70"
              onClick={save}
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Save changes'}
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}

const Field = ({
  label,
  value,
  onChange,
  disabled,
  type = 'text',
  placeholder,
  whiteText,
}: {
  label: string;
  value: string;
  onChange?: (val: string) => void;
  disabled?: boolean;
  type?: string;
  placeholder?: string;
  whiteText?: boolean; // NEW PROP
}) => (
  <label className="flex flex-col gap-1 text-sm text-gray-700">
    {label}
    <input
      type={type}
      className={`border rounded px-3 py-2 focus:outline-none focus:ring disabled:bg-gray-100 
        ${whiteText ? 'text-white placeholder:text-gray-300 bg-gray-800' : ''}`}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange?.(e.target.value)}
      disabled={disabled}
    />
  </label>
);
