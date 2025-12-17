import { ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, User as UserIcon, BookOpen, LayoutDashboard, PlusCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface LayoutProps {
  children: ReactNode;
}

const baseNav = [{ label: 'Profile', to: '/profile', icon: UserIcon }];

const instructorNav = [
  { label: 'Dashboard', to: '/instructor/dashboard', icon: LayoutDashboard },
  { label: 'My Courses', to: '/courses', icon: BookOpen },
  { label: 'Create Course', to: '/instructor/courses/create', icon: PlusCircle },
];

const studentNav = [
  { label: 'Dashboard', to: '/student/dashboard', icon: LayoutDashboard },
  { label: 'All Courses', to: '/courses', icon: BookOpen },
];

export const Layout = ({ children }: LayoutProps) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const links = [
    ...(user?.role === 'instructor' ? instructorNav : []),
    ...(user?.role === 'student' ? studentNav : []),
    ...baseNav,
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="flex items-center justify-between bg-white border-b px-4 py-3">
        <div className="text-lg font-semibold">LMS</div>
        <div className="flex items-center gap-3">
          {user && <span className="text-sm text-gray-700">Hi, {user.name}</span>}
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1 rounded border px-3 py-1 text-sm hover:bg-gray-100"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </header>
      <div className="flex">
        <nav className="w-60 bg-white border-r min-h-screen p-4 space-y-1">
          {links.map((item) => {
            const active = location.pathname.startsWith(item.to);
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-2 rounded px-3 py-2 text-sm ${
                  active ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Icon size={16} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
};








