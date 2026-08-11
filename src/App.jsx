// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import InstructorDashboard from "./pages/Instructor/InstructorDashboard";
import MyCourses from "./pages/Instructor/MyCourses";
import CreateEditCourse from "./pages/Instructor/CreateEditCourse";
import LessonManagement from "./pages/Instructor/LessonManagement";
import StudentsResults from "./pages/Instructor/StudentsResults";

import StudentDashboard from "./pages/StudentDashboard";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />

          <Route
            path="/instructor/courses"
            element={
              <ProtectedRoute allowedRoles={["INSTRUCTOR"]}>
                <MyCourses />
              </ProtectedRoute>
            }
          />

          <Route
            path="/instructor/dashboard"
            element={
              <ProtectedRoute allowedRoles={["INSTRUCTOR"]}>
                <InstructorDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/instructor/courses/new"
            element={
              <ProtectedRoute allowedRoles={["INSTRUCTOR"]}>
                <CreateEditCourse />
              </ProtectedRoute>
            }
          />

          <Route
            path="/instructor/lessons"
            element={
              <ProtectedRoute allowedRoles={["INSTRUCTOR"]}>
                <LessonManagement />
              </ProtectedRoute>
            }
          />

          <Route
            path="/instructor/students"
            element={
              <ProtectedRoute allowedRoles={["INSTRUCTOR"]}>
                <StudentsResults />
              </ProtectedRoute>
            }
          />

          {/*Student Routes*/}
          <Route
            path="/student/dashboard"
            element={
              <ProtectedRoute allowedRoles={["STUDENT"]}>
                <StudentDashboard />
              </ProtectedRoute>
            }
          />

          {/* catch-all for any unmatched path */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
