import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

export default function StudentDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [myCourses, setMyCourses] = useState([]);
  const [browseCourses, setBrowseCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  async function fetchDashboardData() {
    setLoading(true);
    setError('');
    try {
      const [purchasedRes, availableRes] = await Promise.all([
        axiosClient.get('/student/courses/purchased'),
        axiosClient.get('/student/courses/browse'),
      ]);
      setMyCourses(purchasedRes.data);
      setBrowseCourses(availableRes.data);
    } catch (err) {
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Student Dashboard</h1>
        <div className="header-right">
          <span>Welcome, {user?.username}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      {error && <p className="error-banner">{error}</p>}

      <section className="my-courses">
        <h2>My Courses</h2>
        {loading && <p>Loading...</p>}
        {!loading && myCourses.length === 0 && (
          <p>You haven't purchased any courses yet.</p>
        )}
        {!loading && myCourses.length > 0 && (
          <ul>
            {myCourses.map((course) => (
              <li key={course.id} className="course-card">
                <h3>{course.title}</h3>
                <button onClick={() => navigate(`/student/courses/${course.id}`)}>
                  Continue Learning
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="browse-courses">
        <h2>Browse Courses</h2>
        {loading && <p>Loading...</p>}
        {!loading && browseCourses.length === 0 && (
          <p>No courses available right now.</p>
        )}
        {!loading && browseCourses.length > 0 && (
          <ul>
            {browseCourses.map((course) => (
              <li key={course.id} className="course-card">
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <span>₹{course.price}</span>
                <button onClick={() => navigate(`/student/courses/${course.id}/purchase`)}>
                  Buy Now
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}