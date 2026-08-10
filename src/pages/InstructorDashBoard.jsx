import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import axiosClient from "../api/axiosClient";

export default function InstructorDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // const [courses, setCourses] = useState([]);
  // in InstructorDashboard.jsx
  const MOCK_COURSES = [
    {
      id: 1,
      title: "Intro to DBMS",
      description: "Fundamentals of databases",
      enrolledCount: 42,
    },
    {
      id: 2,
      title: "React from Scratch",
      description: "Build real apps with React",
      enrolledCount: 18,
    },
  ];

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCourses();
  }, []);

  // async function fetchCourses() {
  //   setLoading(true);
  //   setError("");
  //   try {
  //     const res = await axiosClient.get("/instructor/courses");
  //     setCourses(res.data);
  //   } catch (err) {
  //     setError("Failed to load courses");
  //   } finally {
  //     setLoading(false);
  //   }
  // }
  async function fetchCourses() {
    setLoading(true);
    setError("");
    try {
      if (import.meta.env.VITE_USE_MOCK_AUTH === "true") {
        setCourses(MOCK_COURSES);
        return;
      }
      const res = await axiosClient.get("/instructor/courses");
      setCourses(res.data);
    } catch (err) {
      setError("Failed to load courses");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Instructor Dashboard</h1>
        <div className="header-right">
          <span>Welcome, {user?.username}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <section className="dashboard-actions">
        <button onClick={() => navigate("/instructor/courses/new")}>
          + Upload New Course
        </button>
      </section>

      <section className="course-list">
        <h2>Your Courses</h2>

        {loading && <p>Loading courses...</p>}
        {error && <p className="error-banner">{error}</p>}

        {!loading && !error && courses.length === 0 && (
          <p>You haven't uploaded any courses yet.</p>
        )}

        {!loading && courses.length > 0 && (
          <ul>
            {courses.map((course) => (
              <li key={course.id} className="course-card">
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <span>{course.enrolledCount ?? 0} students enrolled</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
