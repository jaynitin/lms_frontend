// src/pages/Instructor/StudentsResults.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import {
  ArrowLeft,
  ChevronDown,
  Search,
  Download,
  Eye,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  Users,
  GraduationCap,
  Clock,
  TrendingUp,
  CheckCircle2,
  BookOpen,
  Medal,
} from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

// NOTE: mock data — no student/results endpoints exist on the backend yet.
// Once available (likely GET /api/instructor/courses/:id/students), replace
// with a useEffect + axiosClient fetch, same pattern as MyCourses.jsx.
const COURSE = {
  title: "React.js for Beginners",
  category: "Web Development",
  lessonCount: 12,
  studentCount: 856,
};

const STUDENTS = [
  {
    id: 1,
    name: "Aarav Sharma",
    email: "aarav@example.com",
    initials: "AS",
    color: "bg-tertiary/20 text-tertiary",
    enrolled: "May 18, 2025",
    progress: 85,
    score: 92,
    status: "Completed",
    lastActive: "May 18, 2025",
  },
  {
    id: 2,
    name: "Priya Reddy",
    email: "priya@example.com",
    initials: "PR",
    color: "bg-quaternary/20 text-quaternary",
    enrolled: "May 17, 2025",
    progress: 72,
    score: 78,
    status: "In Progress",
    lastActive: "May 18, 2025",
  },
  {
    id: 3,
    name: "Rohan Kapoor",
    email: "rohan@example.com",
    initials: "RK",
    color: "bg-secondary/20 text-secondary",
    enrolled: "May 16, 2025",
    progress: 45,
    score: 56,
    status: "In Progress",
    lastActive: "May 17, 2025",
  },
  {
    id: 4,
    name: "Neha Gupta",
    email: "neha@example.com",
    initials: "NG",
    color: "bg-tertiary/20 text-tertiary",
    enrolled: "May 15, 2025",
    progress: 100,
    score: 98,
    status: "Completed",
    lastActive: "May 18, 2025",
  },
  {
    id: 5,
    name: "Mohit Tiwari",
    email: "mohit@example.com",
    initials: "MT",
    color: "bg-quaternary/20 text-quaternary",
    enrolled: "May 14, 2025",
    progress: 60,
    score: 65,
    status: "In Progress",
    lastActive: "May 16, 2025",
  },
  {
    id: 6,
    name: "Sneha Kulkarni",
    email: "sneha@example.com",
    initials: "SK",
    color: "bg-secondary/20 text-secondary",
    enrolled: "May 13, 2025",
    progress: 30,
    score: 42,
    status: "Not Started",
    lastActive: "May 13, 2025",
  },
  {
    id: 7,
    name: "Vikram Bansal",
    email: "vikram@example.com",
    initials: "VB",
    color: "bg-tertiary/20 text-tertiary",
    enrolled: "May 12, 2025",
    progress: 15,
    score: 25,
    status: "Not Started",
    lastActive: "May 12, 2025",
  },
  {
    id: 8,
    name: "Ananya Yadav",
    email: "ananya@example.com",
    initials: "AY",
    color: "bg-quaternary/20 text-quaternary",
    enrolled: "May 11, 2025",
    progress: 90,
    score: 94,
    status: "Completed",
    lastActive: "May 18, 2025",
  },
];

const TOP_PERFORMERS = [
  { rank: 1, name: "Neha Gupta", email: "neha@example.com", score: 98 },
  { rank: 2, name: "Ananya Yadav", email: "ananya@example.com", score: 94 },
  { rank: 3, name: "Aarav Sharma", email: "aarav@example.com", score: 92 },
];

const PROGRESS_BREAKDOWN = [
  { name: "Completed", value: 487, color: "#44A1A4" },
  { name: "In Progress", value: 62, color: "#325E6A" },
  { name: "Not Started", value: 298, color: "#B9A8D9" },
];

const STATUS_STYLES = {
  Completed: "bg-tertiary/15 text-tertiary",
  "In Progress": "bg-secondary/15 text-secondary",
  "Not Started": "bg-quaternary/15 text-quaternary",
};

const SCORE_COLOR = (score) =>
  score >= 80
    ? "text-tertiary"
    : score >= 50
      ? "text-quaternary"
      : "text-red-500";

const TABS = ["Students", "Results & Analytics"];
const PAGE_SIZE = 8;
const TOTAL_STUDENTS = 856; // full roster count, independent of mock page data

export default function StudentsResults() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("Students");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filtered = STUDENTS.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()),
  );

  const totalPages = 107; // matches the reference's mock pagination (856 students / 8 per page)
  const pageItems = filtered;

  return (
    <div className="min-h-screen bg-[#F7F5F2] font-body flex flex-col">
      <Navbar />
      <div className="flex flex-1 overflow-hidden bg-[#F7F5F2] font-body">
        <Sidebar active="Students & Results" />

        <main className="flex-1 px-8 py-6 overflow-y-auto">
          {/* Header */}
          <button
            onClick={() => navigate("/instructor/courses")}
            className="flex items-center gap-2 text-sm text-tertiary font-medium mb-4 hover:underline"
          >
            <ArrowLeft size={16} /> Back to My Courses
          </button>

          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="font-display text-2xl text-primary">
                Students & Results
              </h1>
              <p className="text-secondary/60 text-sm mt-1">
                Track student progress, performance and results for your course.
              </p>
            </div>

            <button className="flex items-center gap-3 border border-secondary/20 rounded-lg px-4 py-2.5 bg-white">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shrink-0">
                <BookOpen size={16} className="text-tertiary" />
              </div>
              <div className="text-left">
                <p className="text-sm font-medium text-primary">
                  {COURSE.title}
                </p>
                <p className="text-xs text-secondary/50">
                  {COURSE.category} • {COURSE.lessonCount} Lessons •{" "}
                  {COURSE.studentCount} Students
                </p>
              </div>
              <ChevronDown size={16} className="text-secondary/50 shrink-0" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-secondary/10 mb-5">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2.5 text-sm font-medium border-b-2 transition ${
                  activeTab === tab
                    ? "border-tertiary text-primary"
                    : "border-transparent text-secondary/50 hover:text-secondary"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">
            {/* Left — main panel */}
            <div>
              {activeTab === "Students" && (
                <>
                  {/* Search + filters */}
                  <div className="flex flex-col sm:flex-row gap-3 mb-4">
                    <div className="relative flex-1">
                      <Search
                        size={16}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary/40"
                      />
                      <input
                        value={search}
                        onChange={(e) => {
                          setSearch(e.target.value);
                          setPage(1);
                        }}
                        placeholder="Search students by name or email..."
                        className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-secondary/20 bg-white text-sm text-primary placeholder:text-secondary/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-tertiary transition"
                      />
                    </div>
                    <button className="flex items-center gap-2 border border-secondary/20 rounded-lg px-4 py-2.5 text-sm text-primary bg-white">
                      All Progress <ChevronDown size={16} />
                    </button>
                    <button className="flex items-center gap-2 border border-secondary/20 rounded-lg px-4 py-2.5 text-sm text-primary bg-white">
                      Sort by: Newest <ChevronDown size={16} />
                    </button>
                    <button className="flex items-center gap-2 border border-secondary/20 rounded-lg px-4 py-2.5 text-sm text-primary bg-white">
                      <Download size={15} /> Export
                    </button>
                  </div>

                  {/* Table */}
                  <div className="bg-white rounded-xl border border-secondary/10 overflow-hidden">
                    <div className="grid grid-cols-[1.6fr_1fr_1fr_0.7fr_0.9fr_1fr_auto] gap-3 px-5 py-3 border-b border-secondary/10 text-xs font-medium text-secondary/60">
                      <span>Student</span>
                      <span>Enrollment Date</span>
                      <span>Progress</span>
                      <span>Score</span>
                      <span>Status</span>
                      <span>Last Active</span>
                      <span>Actions</span>
                    </div>

                    {pageItems.length === 0 && (
                      <p className="px-5 py-6 text-sm text-secondary/50">
                        No students match your search.
                      </p>
                    )}

                    <div className="divide-y divide-secondary/10">
                      {pageItems.map((s) => (
                        <div
                          key={s.id}
                          className="grid grid-cols-[1.6fr_1fr_1fr_0.7fr_0.9fr_1fr_auto] gap-3 px-5 py-3.5 items-center"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className={`w-9 h-9 rounded-full ${s.color} flex items-center justify-center text-xs font-semibold shrink-0`}
                            >
                              {s.initials}
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-primary truncate">
                                {s.name}
                              </p>
                              <p className="text-xs text-secondary/50 truncate">
                                {s.email}
                              </p>
                            </div>
                          </div>

                          <span className="text-sm text-secondary/70">
                            {s.enrolled}
                          </span>

                          <div>
                            <span className="text-sm text-primary font-medium">
                              {s.progress}%
                            </span>
                            <div className="w-24 h-1.5 rounded-full bg-secondary/10 mt-1">
                              <div
                                className="h-1.5 rounded-full bg-tertiary"
                                style={{ width: `${s.progress}%` }}
                              />
                            </div>
                          </div>

                          <span
                            className={`text-sm font-semibold ${SCORE_COLOR(s.score)}`}
                          >
                            {s.score}/100
                          </span>

                          <span
                            className={`w-fit text-xs px-2.5 py-1 rounded-full font-medium ${STATUS_STYLES[s.status]}`}
                          >
                            {s.status}
                          </span>

                          <span className="text-sm text-secondary/70">
                            {s.lastActive}
                          </span>

                          <div className="flex items-center gap-2">
                            <button className="text-secondary/50 hover:text-primary">
                              <Eye size={16} />
                            </button>
                            <button className="text-secondary/50 hover:text-primary">
                              <MoreVertical size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pagination */}
                  <div className="flex items-center justify-between mt-4">
                    <p className="text-xs text-secondary/60">
                      Showing 1 to {pageItems.length} of {TOTAL_STUDENTS}{" "}
                      students
                    </p>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={page === 1}
                        className="w-8 h-8 flex items-center justify-center rounded-lg border border-secondary/20 text-secondary/60 disabled:opacity-40"
                      >
                        <ChevronLeft size={14} />
                      </button>
                      {[1, 2, 3].map((n) => (
                        <button
                          key={n}
                          onClick={() => setPage(n)}
                          className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition ${
                            page === n
                              ? "bg-tertiary text-white"
                              : "border border-secondary/20 text-secondary/60"
                          }`}
                        >
                          {n}
                        </button>
                      ))}
                      <span className="text-secondary/40 px-1">…</span>
                      <button
                        onClick={() => setPage(totalPages)}
                        className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition ${
                          page === totalPages
                            ? "bg-tertiary text-white"
                            : "border border-secondary/20 text-secondary/60"
                        }`}
                      >
                        {totalPages}
                      </button>
                      <button
                        onClick={() =>
                          setPage((p) => Math.min(totalPages, p + 1))
                        }
                        disabled={page === totalPages}
                        className="w-8 h-8 flex items-center justify-center rounded-lg border border-secondary/20 text-secondary/60 disabled:opacity-40"
                      >
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </>
              )}

              {activeTab === "Results & Analytics" && (
                <div className="bg-white rounded-xl border border-secondary/10 p-5 flex items-center justify-center py-16 text-sm text-secondary/40 border-dashed">
                  Detailed analytics — score distribution, quiz breakdowns, and
                  trends go here.
                </div>
              )}
            </div>

            {/* Right — stats, chart, top performers */}
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-3">
                <StatCard
                  icon={Users}
                  iconBg="bg-tertiary/15"
                  iconColor="text-tertiary"
                  value="856"
                  label="Total Students"
                />
                <StatCard
                  icon={GraduationCap}
                  iconBg="bg-secondary/15"
                  iconColor="text-secondary"
                  value="487"
                  label="Completed"
                />
                <StatCard
                  icon={Clock}
                  iconBg="bg-quaternary/15"
                  iconColor="text-quaternary"
                  value="62"
                  label="In Progress"
                />
                <StatCard
                  icon={TrendingUp}
                  iconBg="bg-primary/10"
                  iconColor="text-primary"
                  value="298"
                  label="Not Started"
                />
              </div>

              <div className="bg-white rounded-xl border border-secondary/10 p-5">
                <div className="flex items-center gap-2 mb-1">
                  <CheckCircle2 size={16} className="text-tertiary" />
                  <p className="font-display text-lg text-primary">76.8%</p>
                </div>
                <p className="text-xs text-secondary/50">
                  Avg. Completion Rate
                </p>
              </div>

              <div className="bg-white rounded-xl border border-secondary/10 p-5">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="font-display text-base text-primary">
                    Course Progress Overview
                  </h2>
                  <button className="flex items-center gap-1 text-xs text-secondary/60 border border-secondary/20 rounded-lg px-2.5 py-1">
                    This Week <ChevronDown size={12} />
                  </button>
                </div>

                <div className="flex items-center gap-4">
                  <div className="relative w-32 h-32 shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={PROGRESS_BREAKDOWN}
                          dataKey="value"
                          innerRadius={38}
                          outerRadius={58}
                          paddingAngle={2}
                          stroke="none"
                        >
                          {PROGRESS_BREAKDOWN.map((entry, i) => (
                            <Cell key={i} fill={entry.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <p className="font-display text-lg text-primary leading-none">
                        856
                      </p>
                      <p className="text-[10px] text-secondary/50 mt-0.5">
                        Students
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs">
                    {PROGRESS_BREAKDOWN.map((entry) => (
                      <div key={entry.name} className="flex items-center gap-2">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: entry.color }}
                        />
                        <span className="text-secondary/70 flex-1">
                          {entry.name} ({entry.value})
                        </span>
                        <span className="text-primary font-medium">
                          {((entry.value / 856) * 100).toFixed(1)}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-secondary/10 p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display text-base text-primary">
                    Top Performers
                  </h2>
                  <button className="text-xs text-tertiary font-medium hover:underline">
                    View All
                  </button>
                </div>

                <div className="space-y-3 mb-4">
                  {TOP_PERFORMERS.map((p) => (
                    <div key={p.rank} className="flex items-center gap-3">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                          p.rank === 1
                            ? "bg-quaternary/20 text-quaternary"
                            : p.rank === 2
                              ? "bg-secondary/20 text-secondary"
                              : "bg-tertiary/20 text-tertiary"
                        }`}
                      >
                        {p.rank}
                      </div>
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold text-primary shrink-0">
                        {p.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-primary truncate">
                          {p.name}
                        </p>
                        <p className="text-xs text-secondary/50 truncate">
                          {p.email}
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-tertiary shrink-0">
                        {p.score}/100
                      </span>
                    </div>
                  ))}
                </div>

                <button className="w-full border border-tertiary text-tertiary text-sm font-medium py-2 rounded-lg hover:bg-tertiary/5 transition">
                  View All Results
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, iconBg, iconColor, value, label }) {
  return (
    <div className="bg-white rounded-xl border border-secondary/10 p-4">
      <div
        className={`w-9 h-9 rounded-full ${iconBg} flex items-center justify-center mb-2`}
      >
        <Icon size={16} className={iconColor} />
      </div>
      <p className="font-display text-xl text-primary leading-none">{value}</p>
      <p className="text-xs text-secondary/50 mt-1">{label}</p>
    </div>
  );
}
