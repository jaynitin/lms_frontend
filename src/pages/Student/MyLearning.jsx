// src/pages/Student/MyLearning.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import StudentSidebar from '../../components/StudentSidebar';
import {
  ArrowLeft, Check, Bookmark, Play, SkipForward, Volume2,
  Settings, Maximize, Captions, ThumbsUp, Share2, MessageCircleQuestion,
  ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Clock, CheckCircle2, Circle,
} from 'lucide-react';

// NOTE: entirely mock — no lesson/progress endpoints exist on the backend
// yet. Once available, replace COURSE_CONTENT/CURRENT_LESSON with a
// useEffect + axiosClient fetch, same pattern as other pages.
const CURRENT_LESSON = {
  courseTitle: 'Node.js Fundamentals',
  lessonNumber: 12,
  totalLessons: 78,
  lessonTitle: 'Express.js Routing',
  videoTitle: 'Express.js Routing',
  videoSubtitle: 'Handling routes in Node.js applications',
  currentTime: '04:32',
  duration: '15:48',
  description:
    "In this lesson, we will learn how to handle routes in Express.js. You'll understand how to create route handlers, use route parameters, and organize routes effectively.",
  learnPoints: [
    'Understand Express.js routing basics',
    'Create GET and POST routes',
    'Use route parameters',
    'Organize routes using Router',
  ],
  likes: 245,
  previousLesson: { title: 'Express.js Middleware', number: 11 },
  nextLesson: { title: 'Handling Forms', number: 13 },
};

const COURSE_PROGRESS = {
  percent: 65,
  hoursCompleted: 18.2,
  hoursTotal: 24.5,
};

const COURSE_CONTENT = [
  {
    id: 1,
    title: '1. Introduction to Node.js',
    completedCount: 4,
    totalCount: 4,
    expanded: false,
    lessons: [
      { title: '1.1 What is Node.js?', duration: '05:23', completed: true },
      { title: '1.2 Setting Up Node.js', duration: '07:15', completed: true },
      { title: '1.3 Your First Node.js App', duration: '06:42', completed: true },
      { title: '1.4 Node.js Modules', duration: '08:10', completed: true },
    ],
  },
  {
    id: 2,
    title: '2. Express.js Basics',
    completedCount: 3,
    totalCount: 6,
    expanded: true,
    lessons: [
      { title: '2.1 Introduction to Express.js', duration: '06:45', completed: true },
      { title: '2.2 Installing Express.js', duration: '05:18', completed: true },
      { title: '2.3 Express.js Routing', duration: '15:48', completed: false, active: true },
      { title: '2.4 Route Parameters', duration: '10:32', completed: false },
      { title: '2.5 Query Strings', duration: '07:22', completed: false },
      { title: '2.6 Route Handlers', duration: '08:19', completed: false },
    ],
  },
  {
    id: 3,
    title: '3. Working with Middleware',
    completedCount: 0,
    totalCount: 6,
    expanded: false,
    lessons: [],
  },
];

export default function MyLearning() {
  const navigate = useNavigate();

  const [sections, setSections] = useState(COURSE_CONTENT);
  const [markedComplete, setMarkedComplete] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(CURRENT_LESSON.likes);

  function toggleSection(id) {
    setSections((prev) =>
      prev.map((s) => (s.id === id ? { ...s, expanded: !s.expanded } : s))
    );
  }

  function expandAll() {
    setSections((prev) => prev.map((s) => ({ ...s, expanded: true })));
  }

  function toggleLike() {
    setLiked((v) => !v);
    setLikeCount((c) => (liked ? c - 1 : c + 1));
  }

  return (
    <div className="min-h-screen bg-[#F7F5F2] font-body flex flex-col">
      <Navbar active="For Student" />
      <div className="flex flex-1 overflow-hidden">
        <StudentSidebar active="My Learning" />

        <main className="flex-1 px-8 py-6 overflow-y-auto">

          <button
            onClick={() => navigate('/student/learning')}
            className="flex items-center gap-2 text-sm text-tertiary font-medium mb-4 hover:underline"
          >
            <ArrowLeft size={16} /> Back to My Learning
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">

            {/* Left — lesson content */}
            <div>
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="font-display text-2xl text-primary">{CURRENT_LESSON.courseTitle}</h1>
                  <p className="text-secondary/60 text-sm mt-1">
                    Lesson {CURRENT_LESSON.lessonNumber} of {CURRENT_LESSON.totalLessons} • {CURRENT_LESSON.lessonTitle}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => setMarkedComplete((v) => !v)}
                    className={`flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg border transition ${
                      markedComplete
                        ? 'bg-tertiary text-white border-tertiary'
                        : 'border-tertiary text-tertiary hover:bg-tertiary/5'
                    }`}
                  >
                    <Check size={15} /> {markedComplete ? 'Completed' : 'Mark Complete'}
                  </button>
                  <button
                    onClick={() => setBookmarked((v) => !v)}
                    className="w-9 h-9 flex items-center justify-center rounded-lg border border-secondary/20 bg-white"
                  >
                    <Bookmark size={16} className={bookmarked ? 'text-quaternary fill-quaternary' : 'text-secondary/50'} />
                  </button>
                </div>
              </div>

              {/* Video player (mock) */}
              <div className="relative aspect-video rounded-xl bg-primary overflow-hidden mb-2">
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
                  <p className="font-display text-3xl text-white mb-2">{CURRENT_LESSON.videoTitle}</p>
                  <p className="text-tertiary text-sm">{CURRENT_LESSON.videoSubtitle}</p>
                </div>

                {/* Fake controls bar */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-4 pt-8 pb-3">
                  <div className="h-1 rounded-full bg-white/20 mb-3">
                    <div className="h-1 rounded-full bg-tertiary" style={{ width: '29%' }} />
                  </div>
                  <div className="flex items-center justify-between text-white">
                    <div className="flex items-center gap-3">
                      <Play size={16} />
                      <SkipForward size={16} />
                      <Volume2 size={16} />
                      <span className="text-xs">{CURRENT_LESSON.currentTime} / {CURRENT_LESSON.duration}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-medium">1.25x</span>
                      <Captions size={16} />
                      <Settings size={16} />
                      <Maximize size={16} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Lesson details */}
              <h2 className="font-display text-xl text-primary mt-6 mb-2">{CURRENT_LESSON.lessonTitle}</h2>
              <p className="text-sm text-secondary/70 leading-relaxed mb-5">{CURRENT_LESSON.description}</p>

              <div className="grid grid-cols-1 md:grid-cols-[1fr_260px] gap-4 mb-6">
                <div>
                  <p className="text-sm font-semibold text-primary mb-2">What you'll learn</p>
                  <div className="space-y-1.5">
                    {CURRENT_LESSON.learnPoints.map((point, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-secondary/70">
                        <CheckCircle2 size={15} className="text-tertiary shrink-0" />
                        {point}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 mt-5">
                    <button
                      onClick={toggleLike}
                      className={`flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg border transition ${
                        liked ? 'border-tertiary text-tertiary bg-tertiary/5' : 'border-secondary/20 text-primary bg-white'
                      }`}
                    >
                      <ThumbsUp size={14} /> {likeCount}
                    </button>
                    <button className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg border border-secondary/20 text-primary bg-white">
                      <Share2 size={14} /> Share
                    </button>
                  </div>
                </div>

                <div className="bg-tertiary/10 border border-tertiary/20 rounded-xl p-4 flex gap-3 h-fit">
                  <MessageCircleQuestion size={20} className="text-tertiary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-primary mb-1">Stuck somewhere?</p>
                    <p className="text-xs text-secondary/70 mb-2">
                      Ask in the discussion forum and get help from our community.
                    </p>
                    <button className="text-xs text-tertiary font-medium hover:underline">
                      Go to Discussion →
                    </button>
                  </div>
                </div>
              </div>

              {/* Prev / Next lesson nav */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button className="flex items-center gap-3 border border-secondary/20 rounded-xl p-4 bg-white text-left hover:bg-secondary/5 transition">
                  <ChevronLeft size={18} className="text-secondary/50 shrink-0" />
                  <div>
                    <p className="text-xs text-secondary/50">Previous Lesson</p>
                    <p className="text-sm font-medium text-primary">
                      Lesson {CURRENT_LESSON.previousLesson.number}: {CURRENT_LESSON.previousLesson.title}
                    </p>
                  </div>
                </button>
                <button className="flex items-center justify-between gap-3 bg-tertiary rounded-xl p-4 text-white text-left hover:opacity-90 transition">
                  <div>
                    <p className="text-xs text-white/70">Next Lesson</p>
                    <p className="text-sm font-medium">
                      Lesson {CURRENT_LESSON.nextLesson.number}: {CURRENT_LESSON.nextLesson.title}
                    </p>
                  </div>
                  <ChevronRight size={18} className="shrink-0" />
                </button>
              </div>
            </div>

            {/* Right — progress + course content */}
            <div className="space-y-5">
              <div className="bg-white rounded-xl border border-secondary/10 p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-display text-base text-primary">Course Progress</h3>
                  <button className="text-xs text-tertiary font-medium hover:underline">View Course</button>
                </div>
                <div className="h-2 rounded-full bg-secondary/10 mb-2">
                  <div
                    className="h-2 rounded-full bg-tertiary"
                    style={{ width: `${COURSE_PROGRESS.percent}%` }}
                  />
                </div>
                <p className="text-xs text-secondary/60 mb-4">{COURSE_PROGRESS.percent}% Complete</p>

                <div className="flex items-center gap-2 text-xs text-secondary/70">
                  <Clock size={14} className="text-quaternary" />
                  <span>Learning Hours</span>
                  <span className="ml-auto font-medium text-primary">
                    {COURSE_PROGRESS.hoursCompleted} / {COURSE_PROGRESS.hoursTotal}
                  </span>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-secondary/10 p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-display text-base text-primary">Course Content</h3>
                  <button onClick={expandAll} className="text-xs text-tertiary font-medium hover:underline">
                    Expand All
                  </button>
                </div>

                <div className="space-y-1">
                  {sections.map((section) => (
                    <div key={section.id} className="border-b border-secondary/10 last:border-b-0 pb-2 mb-2 last:mb-0 last:pb-0">
                      <button
                        onClick={() => toggleSection(section.id)}
                        className="w-full flex items-center justify-between py-1.5 text-left"
                      >
                        <span className="text-sm font-medium text-primary">{section.title}</span>
                        <span className="flex items-center gap-2 shrink-0">
                          <span className="text-xs text-secondary/50">
                            {section.completedCount}/{section.totalCount}
                          </span>
                          {section.expanded ? (
                            <ChevronUp size={14} className="text-secondary/50" />
                          ) : (
                            <ChevronDown size={14} className="text-secondary/50" />
                          )}
                        </span>
                      </button>

                      {section.expanded && (
                        <div className="space-y-1 mt-1">
                          {section.lessons.map((lesson, i) => (
                            <button
                              key={i}
                              className={`w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg text-left text-xs transition ${
                                lesson.active ? 'bg-tertiary/10' : 'hover:bg-secondary/5'
                              }`}
                            >
                              <span className="flex items-center gap-2 min-w-0">
                                {lesson.completed ? (
                                  <CheckCircle2 size={14} className="text-tertiary shrink-0" />
                                ) : (
                                  <Circle size={14} className="text-secondary/30 shrink-0" />
                                )}
                                <span className={`truncate ${lesson.active ? 'text-primary font-medium' : 'text-secondary/70'}`}>
                                  {lesson.title}
                                </span>
                              </span>
                              <span className="text-secondary/40 shrink-0">{lesson.duration}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}