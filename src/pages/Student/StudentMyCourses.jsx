// src/pages/Student/StudentMyCourses.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import StudentSidebar from '../../components/StudentSidebar';
import {
  Search, ChevronDown, BookOpen, Star, PlayCircle, CheckCircle2,
  Clock, Award,
} from 'lucide-react';

// NOTE: mock data — no enrollment endpoint exists on the backend yet.
// Once available (likely GET /students/:id/courses), replace with a
// useEffect + axiosClient fetch, same pattern as MyCourses.jsx on the
// instructor side.
const ENROLLED_COURSES = [
  {
    id: 1, title: 'React.js for Beginners', instructor: 'John Doe',
    category: 'Web Development', progress: 80, status: 'In Progress',
    lessonsCompleted: 10, totalLessons: 12, lastAccessed: 'May 18, 2025',
  },
  {
    id: 2, title: 'Node.js Fundamentals', instructor: 'Sarah Smith',
    category: 'Web Development', progress: 65, status: 'In Progress',
    lessonsCompleted: 12, totalLessons: 78, lastAccessed: 'May 18, 2025',
  },
  {
    id: 3, title: 'UI/UX Design Basics', instructor: 'Alex Johnson',
    category: 'Design', progress: 30, status: 'In Progress',
    lessonsCompleted: 3, totalLessons: 10, lastAccessed: 'May 14, 2025',
  },
  {
    id: 4, title: 'Python Programming', instructor: 'Michael Lee',
    category: 'Programming', progress: 100, status: 'Completed',
    lessonsCompleted: 16, totalLessons: 16, lastAccessed: 'May 10, 2025',
  },
  {
    id: 5, title: 'Figma for Beginners', instructor: 'David Brown',
    category: 'Design', progress: 100, status: 'Completed',
    lessonsCompleted: 8, totalLessons: 8, lastAccessed: 'May 2, 2025',
  },
  {
    id: 6, title: 'MongoDB Basics', instructor: 'Emma Wilson',
    category: 'Database', progress: 0, status: 'Not Started',
    lessonsCompleted: 0, totalLessons: 10, lastAccessed: '—',
  },
];

const TABS = ['All Courses', 'In Progress', 'Completed', 'Not Started'];

const STATUS_STYLES = {
  Completed: 'bg-tertiary/15 text-tertiary',
  'In Progress': 'bg-secondary/15 text-secondary',
  'Not Started': 'bg-quaternary/15 text-quaternary',
};

export default function StudentMyCourses() {
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('All Courses');

  const filtered = ENROLLED_COURSES.filter((c) => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase());
    const matchesTab = activeTab === 'All Courses' || c.status === activeTab;
    return matchesSearch && matchesTab;
  });

  const counts = {
    'All Courses': ENROLLED_COURSES.length,
    'In Progress': ENROLLED_COURSES.filter((c) => c.status === 'In Progress').length,
    Completed: ENROLLED_COURSES.filter((c) => c.status === 'Completed').length,
    'Not Started': ENROLLED_COURSES.filter((c) => c.status === 'Not Started').length,
  };

  return (
    <div className="min-h-screen bg-[#F7F5F2] font-body flex flex-col">
      <Navbar active="For Student" />
      <div className="flex flex-1 overflow-hidden">
        <StudentSidebar active="My Courses" />

        <main className="flex-1 px-8 py-6 overflow-y-auto">

          <h1 className="font-display text-2xl text-primary mb-1">My Courses</h1>
          <p className="text-secondary/60 text-sm mb-6">
            All the courses you're enrolled in, in one place.
          </p>

          {/* Stat cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <StatCard icon={BookOpen} iconBg="bg-tertiary/15" iconColor="text-tertiary"
              value={ENROLLED_COURSES.length} label="Total Courses" />
            <StatCard icon={PlayCircle} iconBg="bg-secondary/15" iconColor="text-secondary"
              value={counts['In Progress']} label="In Progress" />
            <StatCard icon={CheckCircle2} iconBg="bg-tertiary/15" iconColor="text-tertiary"
              value={counts.Completed} label="Completed" />
            <StatCard icon={Award} iconBg="bg-quaternary/15" iconColor="text-quaternary"
              value={counts.Completed} label="Certificates Earned" />
          </div>

          {/* Search */}
          <div className="relative mb-5">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary/40" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your courses..."
              className="w-full max-w-md pl-9 pr-4 py-2.5 rounded-lg border border-secondary/20 bg-white text-sm text-primary placeholder:text-secondary/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-tertiary transition"
            />
          </div>

          {/* Tabs */}
          <div className="flex border-b border-secondary/10 mb-5">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition ${
                  activeTab === tab
                    ? 'border-tertiary text-primary'
                    : 'border-transparent text-secondary/50 hover:text-secondary'
                }`}
              >
                {tab}
                <span className="text-xs bg-secondary/10 text-secondary/60 px-1.5 py-0.5 rounded-full">
                  {counts[tab]}
                </span>
              </button>
            ))}
          </div>

          {/* Course grid */}
          {filtered.length === 0 ? (
            <p className="text-sm text-secondary/50">No courses match your search.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((course) => (
                <div key={course.id} className="bg-white rounded-xl border border-secondary/10 overflow-hidden">
                  <div className="aspect-video bg-primary flex items-center justify-center">
                    <BookOpen size={26} className="text-tertiary" />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs bg-tertiary/15 text-tertiary px-2.5 py-0.5 rounded-full font-medium">
                        {course.category}
                      </span>
                      <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${STATUS_STYLES[course.status]}`}>
                        {course.status}
                      </span>
                    </div>

                    <p className="text-sm font-semibold text-primary leading-tight mb-1">{course.title}</p>
                    <p className="text-xs text-secondary/50 mb-3">{course.instructor}</p>

                    <div className="flex items-center gap-2 mb-1">
                      <div className="flex-1 h-1.5 rounded-full bg-secondary/10">
                        <div
                          className="h-1.5 rounded-full bg-tertiary"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-primary shrink-0">{course.progress}%</span>
                    </div>
                    <p className="text-xs text-secondary/50 mb-3">
                      {course.lessonsCompleted}/{course.totalLessons} lessons
                    </p>

                    <div className="flex items-center justify-between text-xs text-secondary/50 mb-3">
                      <span className="flex items-center gap-1">
                        <Clock size={12} /> Last accessed {course.lastAccessed}
                      </span>
                    </div>

                    <button
                      onClick={() => navigate('/student/learning')}
                      className="w-full bg-primary text-white text-sm font-medium py-2 rounded-lg hover:bg-secondary transition"
                    >
                      {course.status === 'Completed'
                        ? 'Review Course'
                        : course.status === 'Not Started'
                        ? 'Start Course'
                        : 'Continue Learning'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, iconBg, iconColor, value, label }) {
  return (
    <div className="bg-white rounded-xl border border-secondary/10 p-5">
      <div className={`w-10 h-10 rounded-full ${iconBg} flex items-center justify-center mb-3`}>
        <Icon size={18} className={iconColor} />
      </div>
      <p className="font-display text-2xl text-primary mb-1">{value}</p>
      <p className="text-xs text-secondary/60">{label}</p>
    </div>
  );
}