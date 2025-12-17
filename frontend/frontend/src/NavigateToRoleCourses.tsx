import { Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
export const NavigateToRoleCourses = () => {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>; // wait for user fetch

  const role = user?.role || localStorage.getItem("role");

  if (!role) return <Navigate to="/login" replace />;
  if (role === "student") return <Navigate to="/student/courses" replace />;
  if (role === "instructor") return <Navigate to="/instructor/courses" replace />;

  return <Navigate to="/login" replace />;
};
