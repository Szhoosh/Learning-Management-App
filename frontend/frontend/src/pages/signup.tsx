import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const SignUpPage = () => {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'student' | 'instructor'>('student');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { signup } = useAuth();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await signup({ name, password, role });
      navigate(role === 'student' ? '/student/dashboard' : '/instructor/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md bg-white shadow rounded-lg p-6 space-y-4">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Create account</h2>
          <p className="text-sm text-gray-600">Join the LMS to start learning or teaching</p>
        </div>
        <form className="space-y-3" onSubmit={handleSubmit}>
          <input
            type="text"
            value={name}
            placeholder="Name"
            className="w-full rounded border px-3 py-2 focus:outline-none focus:ring"
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="password"
            value={password}
            placeholder="Password (min 6 chars)"
            className="w-full rounded border px-3 py-2 focus:outline-none focus:ring"
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />
          <select
            className="w-full rounded border px-3 py-2 focus:outline-none focus:ring"
            value={role}
            onChange={(e) => setRole(e.target.value as 'student' | 'instructor')}
          >
            <option value="student">Student</option>
            <option value="instructor">Instructor</option>
          </select>
          <button
            className="w-full bg-blue-600 text-white rounded py-2 font-medium hover:bg-blue-700 disabled:opacity-70"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Creating...' : 'Sign Up'}
          </button>
          {error && <p className="text-sm text-red-600">{error}</p>}
        </form>
        <p className="text-sm text-gray-700">
          Already have an account?{' '}
          <Link className="text-blue-600 underline" to="/login">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUpPage;
