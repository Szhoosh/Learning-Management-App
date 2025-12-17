import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import SignInPage from './pages/login';
import SignUpPage from './pages/signup';
import { Profile } from './pages/Profile';
import { Courses } from './pages/Courses';
import { Dashboard } from './pages/Student/Dashboard';
import { CourseDetails } from './pages/Student/CourseDetail';
import { CreateCoursePage } from './pages/Instructor/CreateCourse';
import { LessonManager } from './pages/Instructor/LessonManager';
import { InstructorCourseDetail } from './pages/Instructor/CourseDetail';
import { RoleRoute } from './routes/RoleRoute';
import InstructorDashboard from './pages/Instructor/Dashboard';
import { useAuth } from './context/AuthContext';

const Protected = ({ element }: { element: JSX.Element }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  return user ? element : <Navigate to="/login" replace />;
};

const PublicCourseView = ({ element }: { element: JSX.Element }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;

  // Allow both instructors and students to view courses
  return element;
};

function App() {
  return (
      <BrowserRouter>
        <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<SignInPage />} />
          <Route path="/signup" element={<SignUpPage />} />
        <Route path="/profile" element={<Protected element={<Profile />} />} />
        <Route path="/courses" element={<PublicCourseView element={<Courses />} />} />

        {/* Instructor Routes */}
        <Route
          path="/instructor/dashboard"
          element={<RoleRoute allowedRoles={['instructor']} element={<InstructorDashboard />} />}
        />
        <Route
          path="/instructor/courses/create"
          element={<RoleRoute allowedRoles={['instructor']} element={<CreateCoursePage />} />}
        />
        <Route
          path="/instructor/courses/:id"
          element={<RoleRoute allowedRoles={['instructor']} element={<InstructorCourseDetail />} />}
        />
        <Route
          path="/instructor/courses/:id/lessons"
          element={<RoleRoute allowedRoles={['instructor']} element={<LessonManager />} />}
        />

        {/* Student Routes */}
        <Route
          path="/student/dashboard"
          element={<RoleRoute allowedRoles={['student']} element={<Dashboard />} />}
        />

        {/* Course viewing for both instructors and students */}
        <Route
          path="/student/course/:id"
          element={<PublicCourseView element={<CourseDetails />} />}
        />

          {/* Catch-all */}
        <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
  );
}

export default App;
