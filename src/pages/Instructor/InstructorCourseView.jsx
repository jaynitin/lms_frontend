import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Clock3,
  Edit,
  Eye,
  FileText,
  PlayCircle,
  Plus,
  Settings,
  Star,
  Trash2,
  Users,
  IndianRupee,
  CheckCircle2,
  MoreVertical,
} from "lucide-react";

export default function InstructorCourseView() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expandedSections, setExpandedSections] = useState({});

  useEffect(() => {
    fetchCourse();
  }, [courseId]);

  async function fetchCourse() {
    try {
      setLoading(true);

      /*
       * Change this endpoint to match your Spring Boot controller.
       *
       * Example:
       * GET /api/instructor/courses/{courseId}
       */
      const response = await axios.get(
        `http://localhost:8080/api/instructor/courses/${courseId}`
      );

      setCourse(response.data);

      // Open first section by default
      if (response.data?.sections?.length > 0) {
        setExpandedSections({
          [response.data.sections[0].id]: true,
        });
      }
    } catch (error) {
      console.error("Failed to load course:", error);
    } finally {
      setLoading(false);
    }
  }

  function toggleSection(sectionId) {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  }

  function handleEdit() {
    navigate(`/instructor/courses/${courseId}/edit`);
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-secondary/5 flex items-center justify-center">
        <div className="text-primary font-medium">
          Loading course...
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-secondary/5 flex flex-col items-center justify-center">
        <BookOpen size={48} className="text-secondary mb-4" />

        <h2 className="text-xl font-semibold text-primary">
          Course not found
        </h2>

        <button
          onClick={() => navigate("/instructor/courses")}
          className="mt-5 px-5 py-2.5 rounded-lg bg-primary text-white"
        >
          Back to Courses
        </button>
      </div>
    );
  }

  const sections = course.sections ?? [];

  const totalLessons = sections.reduce(
    (total, section) => total + (section.lessons?.length ?? 0),
    0
  );

  return (
    <div className="min-h-screen bg-secondary/5">

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-6 py-8">

        {/* Back */}
        <button
          onClick={() => navigate("/instructor/courses")}
          className="flex items-center gap-2 text-sm text-primary/70 hover:text-primary transition mb-6"
        >
          <ArrowLeft size={17} />
          Back to My Courses
        </button>

        {/* Course Hero */}
        <section className="bg-primary rounded-2xl overflow-hidden mb-6">

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px]">

            {/* Course information */}
            <div className="p-8 lg:p-10 text-white">

              <div className="flex items-center gap-3 mb-5">

                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    course.published
                      ? "bg-green-500/20 text-green-300"
                      : "bg-orange-500/20 text-orange-300"
                  }`}
                >
                  {course.published ? "Published" : "Draft"}
                </span>

                {course.category && (
                  <span className="text-white/60 text-sm">
                    {course.category}
                  </span>
                )}
              </div>

              <h1 className="font-display text-3xl lg:text-4xl font-bold mb-4">
                {course.title}
              </h1>

              <p className="text-white/70 leading-7 max-w-3xl mb-7">
                {course.description}
              </p>

              <div className="flex flex-wrap gap-6 text-sm text-white/75">

                <div className="flex items-center gap-2">
                  <BookOpen size={17} />
                  {sections.length} Sections
                </div>

                <div className="flex items-center gap-2">
                  <PlayCircle size={17} />
                  {totalLessons} Lessons
                </div>

                <div className="flex items-center gap-2">
                  <Users size={17} />
                  {course.enrolledStudents ?? 0} Students
                </div>

                <div className="flex items-center gap-2">
                  <Clock3 size={17} />
                  {course.duration ?? "0h"} Total
                </div>

              </div>
            </div>

            {/* Thumbnail */}
            <div className="bg-black/20 min-h-[240px] lg:min-h-full">

              {course.thumbnail ? (
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full min-h-[240px] flex items-center justify-center">
                  <BookOpen
                    size={70}
                    strokeWidth={1}
                    className="text-white/30"
                  />
                </div>
              )}

            </div>
          </div>
        </section>

        {/* Action bar */}
        <div className="bg-white border border-secondary/10 rounded-xl px-5 py-4 mb-6 flex flex-wrap items-center justify-between gap-4 shadow-sm">

          <div>
            <p className="font-semibold text-primary">
              Course Management
            </p>

            <p className="text-sm text-primary/50 mt-1">
              Manage your course content and settings
            </p>
          </div>

          <div className="flex items-center gap-3">

            <button
              onClick={() =>
                navigate(`/courses/${courseId}`)
              }
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-primary/15 text-primary text-sm font-medium hover:bg-primary/5 transition"
            >
              <Eye size={16} />
              Preview
            </button>

            <button
              onClick={handleEdit}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-quaternary text-white text-sm font-semibold hover:opacity-90 transition"
            >
              <Edit size={16} />
              Edit Course
            </button>

          </div>
        </div>

        {/* Stats */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">

          <StatCard
            icon={<Users size={19} />}
            label="Students"
            value={course.enrolledStudents ?? 0}
          />

          <StatCard
            icon={<IndianRupee size={19} />}
            label="Revenue"
            value={`₹${course.revenue ?? 0}`}
          />

          <StatCard
            icon={<Star size={19} />}
            label="Rating"
            value={course.rating ?? "—"}
          />

          <StatCard
            icon={<Clock3 size={19} />}
            label="Learning Hours"
            value={course.duration ?? "0h"}
          />

        </section>

        {/* Main layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">

          {/* Curriculum */}
          <section>

            <div className="flex items-center justify-between mb-4">

              <div>
                <h2 className="font-display text-2xl font-bold text-primary">
                  Course Content
                </h2>

                <p className="text-sm text-primary/50 mt-1">
                  {sections.length} sections · {totalLessons} lessons
                </p>
              </div>

              <button
                onClick={handleEdit}
                className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-lg border border-primary/15 text-primary text-sm font-medium hover:bg-primary/5 transition"
              >
                <Plus size={16} />
                Add Content
              </button>

            </div>

            <div className="space-y-3">

              {sections.map((section, index) => {

                const isOpen =
                  expandedSections[section.id];

                return (
                  <div
                    key={section.id}
                    className="bg-white border border-secondary/10 rounded-xl overflow-hidden shadow-sm"
                  >

                    {/* Section header */}
                    <button
                      onClick={() =>
                        toggleSection(section.id)
                      }
                      className="w-full px-5 py-4 flex items-center justify-between hover:bg-primary/[0.02] transition"
                    >

                      <div className="flex items-center gap-4 text-left">

                        <div className="w-9 h-9 rounded-lg bg-primary/5 flex items-center justify-center text-primary font-semibold text-sm">
                          {index + 1}
                        </div>

                        <div>
                          <h3 className="font-semibold text-primary">
                            {section.title}
                          </h3>

                          <p className="text-xs text-primary/50 mt-1">
                            {section.lessons?.length ?? 0} lessons
                          </p>
                        </div>

                      </div>

                      {isOpen ? (
                        <ChevronDown
                          size={19}
                          className="text-primary/50"
                        />
                      ) : (
                        <ChevronRight
                          size={19}
                          className="text-primary/50"
                        />
                      )}

                    </button>

                    {/* Lessons */}
                    {isOpen && (
                      <div className="border-t border-secondary/10">

                        {(section.lessons ?? []).map(
                          (lesson, lessonIndex) => (

                            <div
                              key={lesson.id}
                              className="px-5 py-4 flex items-center justify-between border-b last:border-b-0 border-secondary/10 hover:bg-secondary/[0.02] transition"
                            >

                              <div className="flex items-center gap-4">

                                <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center">

                                  {lesson.type === "video" ? (
                                    <PlayCircle
                                      size={17}
                                      className="text-primary/60"
                                    />
                                  ) : (
                                    <FileText
                                      size={17}
                                      className="text-primary/60"
                                    />
                                  )}

                                </div>

                                <div>
                                  <p className="text-sm font-medium text-primary">
                                    {index + 1}.{lessonIndex + 1}{" "}
                                    {lesson.title}
                                  </p>

                                  <p className="text-xs text-primary/40 mt-1 capitalize">
                                    {lesson.type ?? "Lesson"}
                                  </p>
                                </div>

                              </div>

                              <div className="flex items-center gap-4">

                                <span className="text-xs text-primary/50">
                                  {lesson.duration ?? "—"}
                                </span>

                                <button className="text-primary/40 hover:text-primary">
                                  <MoreVertical size={17} />
                                </button>

                              </div>

                            </div>
                          )
                        )}

                      </div>
                    )}

                  </div>
                );
              })}

            </div>

          </section>

          {/* Right sidebar */}
          <aside className="space-y-5">

            {/* Course settings */}
            <div className="bg-white border border-secondary/10 rounded-xl p-5 shadow-sm">

              <h3 className="font-semibold text-primary mb-4">
                Course Settings
              </h3>

              <div className="space-y-2">

                <SettingButton
                  icon={<Edit size={17} />}
                  label="Edit Course"
                  onClick={handleEdit}
                />

                <SettingButton
                  icon={<Settings size={17} />}
                  label="Course Settings"
                  onClick={() =>
                    navigate(
                      `/instructor/courses/${courseId}/settings`
                    )
                  }
                />

                <SettingButton
                  icon={<Eye size={17} />}
                  label="Preview as Student"
                  onClick={() =>
                    navigate(`/courses/${courseId}`)
                  }
                />

              </div>

            </div>

            {/* Course status */}
            <div className="bg-white border border-secondary/10 rounded-xl p-5 shadow-sm">

              <h3 className="font-semibold text-primary mb-4">
                Publishing
              </h3>

              <div className="flex items-start gap-3">

                <div className="w-9 h-9 rounded-full bg-green-500/10 flex items-center justify-center shrink-0">
                  <CheckCircle2
                    size={18}
                    className="text-green-600"
                  />
                </div>

                <div>
                  <p className="text-sm font-medium text-primary">
                    {course.published
                      ? "Course is published"
                      : "Course is a draft"}
                  </p>

                  <p className="text-xs text-primary/50 mt-1 leading-5">
                    {course.published
                      ? "Students can currently access this course."
                      : "Publish this course when your content is ready."}
                  </p>
                </div>

              </div>

              <button className="w-full mt-5 py-2.5 rounded-lg border border-primary/15 text-primary text-sm font-medium hover:bg-primary/5 transition">
                {course.published
                  ? "Unpublish Course"
                  : "Publish Course"}
              </button>

            </div>

            {/* Danger zone */}
            <div className="bg-white border border-red-100 rounded-xl p-5">

              <h3 className="font-semibold text-red-600 mb-2">
                Danger Zone
              </h3>

              <p className="text-xs text-primary/50 leading-5 mb-4">
                Deleting this course is permanent and cannot be
                undone.
              </p>

              <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border border-red-200 text-red-600 text-sm font-medium hover:bg-red-50 transition">
                <Trash2 size={16} />
                Delete Course
              </button>

            </div>

          </aside>

        </div>

      </main>
    </div>
  );
}


/* --------------------------------
   Stat Card
-------------------------------- */

function StatCard({ icon, label, value }) {
  return (
    <div className="bg-white border border-secondary/10 rounded-xl p-5 shadow-sm">

      <div className="flex items-center gap-3 mb-3">

        <div className="w-9 h-9 rounded-lg bg-primary/5 flex items-center justify-center text-primary">
          {icon}
        </div>

        <span className="text-sm text-primary/50">
          {label}
        </span>

      </div>

      <p className="font-display text-2xl font-bold text-primary">
        {value}
      </p>

    </div>
  );
}


/* --------------------------------
   Settings Button
-------------------------------- */

function SettingButton({ icon, label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm text-primary hover:bg-primary/5 transition"
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}