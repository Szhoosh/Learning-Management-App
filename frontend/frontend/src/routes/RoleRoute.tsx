// routes/RoleRoute.tsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface RoleRouteProps {
  allowedRoles: string[];
  element: JSX.Element;
}

export const RoleRoute = ({ allowedRoles, element }: RoleRouteProps) => {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  if (!user) return <Navigate to="/login" replace />;

  if (!allowedRoles.includes(user.role)) {
    // Redirect to appropriate dashboard based on role
    const redirectPath = user.role === 'instructor' ? '/instructor/dashboard' : '/courses';
    return <Navigate to={redirectPath} replace />;
  }

  return element;
};
