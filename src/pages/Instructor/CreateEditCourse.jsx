// src/pages/Instructor/CreateEditCourse.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import {
  ArrowLeft, FileText, Calendar, Tag, Layers, Clock, GripVertical,
  Trash2, Plus, Image as ImageIcon, X,
} from 'lucide-react';

const TABS = [
  { id: 'basic', label: '1. Basic Information', icon: FileText },
  { id: 'curriculum', label: '2. Curriculum', icon: Calendar },
  { id: 'pricing', label: '3. Pricing', icon: Tag },
  { id: 'publish', label: '4. Preview & Publish', icon: Layers },
];

const CATEGORIES = ['Web Development', 'Design', 'Programming', 'Database', 'Marketing'];
const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
const LANGUAGES = ['English', 'Hindi', 'Spanish', 'French'];

export default function CreateEditCourse() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('basic');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [level, setLevel] = useState(LEVELS[0]);
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [duration, setDuration] = useState('');
  const [description, setDescription] = useState('');
  const [outcomes, setOutcomes] = useState(['']);
  const [thumbnail, setThumbnail] = useState(null); // File object
  const [thumbnailPreview, setThumbnailPreview] = useState(null); // object URL

  function updateOutcome(index, value) {
    setOutcomes((prev) => prev.map((o, i) => (i === index ? value : o)));
  }

  function addOutcome() {
    setOutcomes((prev) => [...prev, '']);
  }

  function removeOutcome(index) {
    setOutcomes((prev) => prev.filter((_, i) => i !== index));
  }

  function handleThumbnailChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setThumbnail(file);
    setThumbnailPreview(URL.createObjectURL(file));
  }

  function removeThumbnail() {
    setThumbnail(null);
    setThumbnailPreview(null);
  }

  async function handleSubmit(status) {
    setSubmitting(true);
    setError('');
    try {
      // NOTE: backend endpoint is POST /api/courses/create — exact expected
      // field names/shape not yet confirmed. Adjust the payload below once
      // you check what CourseController.create() actually expects.
      const payload = {
        title,
        subtitle,
        category,
        level,
        language,
        duration,
        description,
        outcomes: outcomes.filter((o) => o.trim() !== ''),
        status, // 'DRAFT' or 'PUBLISHED'
      };
      await axiosClient.post('/courses/create', payload);
      navigate('/instructor/courses');
    } catch (err) {
      setError('Failed to save course. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F5F2] font-body flex flex-col">
    <Navbar />
    <div className="flex flex-1 overflow-hidden bg-[#F7F5F2] font-body">
      <Sidebar active="Create / Edit Course" />

      <main className="flex-1 px-8 py-6 overflow-y-auto">

        {/* Header */}
        <button
          onClick={() => navigate('/instructor/courses')}
          className="flex items-center gap-2 text-sm text-tertiary font-medium mb-4 hover:underline"
        >
          <ArrowLeft size={16} /> Back to My Courses
        </button>

        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="font-display text-2xl text-primary">Create / Edit Course</h1>
            <p className="text-secondary/60 text-sm mt-1">
              Build a high-quality course that helps students learn and grow.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleSubmit('DRAFT')}
              disabled={submitting}
              className="text-sm font-medium px-4 py-2.5 rounded-lg border border-secondary/20 text-primary bg-white hover:bg-secondary/5 transition disabled:opacity-60"
            >
              Save as Draft
            </button>
            <button
              className="text-sm font-medium px-4 py-2.5 rounded-lg border border-tertiary text-tertiary bg-white hover:bg-tertiary/5 transition"
            >
              Preview Course
            </button>
            <button
              onClick={() => handleSubmit('PUBLISHED')}
              disabled={submitting}
              className="text-sm font-medium px-4 py-2.5 rounded-lg bg-primary text-white hover:bg-secondary transition disabled:opacity-60"
            >
              {submitting ? 'Publishing…' : 'Publish Course'}
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-lg bg-quaternary/10 border border-quaternary/30 text-quaternary text-sm px-4 py-2.5">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">

          {/* Left — form */}
          <div className="bg-white rounded-xl border border-secondary/10 overflow-hidden">

            {/* Tabs */}
            <div className="flex border-b border-secondary/10 px-2">
              {TABS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-2 px-4 py-3.5 text-sm font-medium border-b-2 transition ${
                    activeTab === id
                      ? 'border-tertiary text-primary'
                      : 'border-transparent text-secondary/50 hover:text-secondary'
                  }`}
                >
                  <Icon size={15} /> {label}
                </button>
              ))}
            </div>

            <div className="p-6">
              {activeTab === 'basic' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <Field label="Course Title" required>
                      <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g. React.js for Beginners"
                        className={inputClass}
                      />
                    </Field>
                    <Field label="Course Subtitle">
                      <input
                        value={subtitle}
                        onChange={(e) => setSubtitle(e.target.value)}
                        placeholder="A short one-line hook for the course"
                        className={inputClass}
                      />
                    </Field>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <Field label="Course Category" required>
                      <select value={category} onChange={(e) => setCategory(e.target.value)} className={inputClass}>
                        {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </Field>
                    <Field label="Level" required>
                      <select value={level} onChange={(e) => setLevel(e.target.value)} className={inputClass}>
                        {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
                      </select>
                    </Field>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <Field label="Language" required>
                      <select value={language} onChange={(e) => setLanguage(e.target.value)} className={inputClass}>
                        {LANGUAGES.map((l) => <option key={l} value={l}>{l}</option>)}
                      </select>
                    </Field>
                    <Field label="Course Duration">
                      <div className="relative">
                        <Clock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary/40" />
                        <input
                          value={duration}
                          onChange={(e) => setDuration(e.target.value)}
                          placeholder="12"
                          className={`${inputClass} pl-9`}
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-secondary/50">Hours</span>
                      </div>
                    </Field>
                  </div>

                  <Field label="Short Description" required>
                    <textarea
                      value={description}
                      onChange={(e) => e.target.value.length <= 200 && setDescription(e.target.value)}
                      rows={4}
                      placeholder="Describe what this course is about..."
                      className={`${inputClass} resize-none`}
                    />
                    <span className="block text-right text-xs text-secondary/40 mt-1">
                      {description.length}/200
                    </span>
                  </Field>

                  <div>
                    <label className="block text-sm font-medium text-primary mb-2">
                      What will students learn? <span className="text-quaternary">*</span>
                    </label>
                    <div className="space-y-2">
                      {outcomes.map((outcome, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <GripVertical size={16} className="text-secondary/30 shrink-0" />
                          <input
                            value={outcome}
                            onChange={(e) => updateOutcome(i, e.target.value)}
                            placeholder="e.g. Understand the fundamentals of React"
                            className={`${inputClass} flex-1`}
                          />
                          <button
                            onClick={() => removeOutcome(i)}
                            className="text-secondary/40 hover:text-quaternary shrink-0"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={addOutcome}
                      className="w-full mt-2 flex items-center justify-center gap-2 border border-dashed border-tertiary/40 text-tertiary text-sm font-medium py-2.5 rounded-lg hover:bg-tertiary/5 transition"
                    >
                      <Plus size={15} /> Add Learning Outcome
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'curriculum' && (
                <PlaceholderTab text="Curriculum builder — lessons, sections, and video uploads go here." />
              )}
              {activeTab === 'pricing' && (
                <PlaceholderTab text="Pricing options — free, one-time price, or subscription go here." />
              )}
              {activeTab === 'publish' && (
                <PlaceholderTab text="Final review before publishing goes here." />
              )}
            </div>
          </div>

          {/* Right — thumbnail + live preview */}
          <div className="space-y-5">
            <div className="bg-white rounded-xl border border-secondary/10 p-5">
              <p className="text-sm font-semibold text-primary mb-3">
                Course Thumbnail <span className="text-quaternary">*</span>
              </p>

              <div className="w-full aspect-video rounded-lg bg-primary flex items-center justify-center mb-3 overflow-hidden relative">
                {thumbnailPreview ? (
                  <img src={thumbnailPreview} alt="Thumbnail preview" className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon size={32} className="text-tertiary/50" />
                )}
              </div>

              <p className="text-xs text-secondary/50 mb-3">Recommended size: 1280x720px</p>

              <div className="flex gap-2">
                <label className="flex-1 text-center text-sm font-medium border border-tertiary text-tertiary py-2 rounded-lg cursor-pointer hover:bg-tertiary/5 transition">
                  Change Image
                  <input type="file" accept="image/*" onChange={handleThumbnailChange} className="hidden" />
                </label>
                <button
                  onClick={removeThumbnail}
                  className="flex items-center gap-1 text-sm font-medium text-quaternary px-3 py-2 rounded-lg hover:bg-quaternary/5 transition"
                >
                  <X size={14} /> Remove
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-secondary/10 p-5">
              <p className="text-sm font-semibold text-primary mb-4">Course Preview</p>
              <div className="space-y-3 text-sm">
                <PreviewRow label="Title" value={title || '—'} />
                <PreviewRow label="Subtitle" value={subtitle || '—'} />
                <PreviewRow label="Category" value={category} />
                <PreviewRow label="Level" value={<span className="bg-tertiary/15 text-tertiary text-xs px-2 py-0.5 rounded-full font-medium">{level}</span>} />
                <PreviewRow label="Duration" value={duration ? `${duration} Hours` : '—'} />
                <PreviewRow label="Language" value={language} />
              </div>
            </div>
          </div>
        </div>
      </main>
      </div>
    </div>
  );
}

const inputClass =
  'w-full rounded-lg border border-secondary/20 bg-white px-3.5 py-2.5 text-sm text-primary placeholder:text-secondary/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus:border-tertiary transition';

function Field({ label, required, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-primary mb-1.5">
        {label} {required && <span className="text-quaternary">*</span>}
      </label>
      {children}
    </div>
  );
}

function PreviewRow({ label, value }) {
  return (
    <div>
      <p className="text-xs text-secondary/50 mb-0.5">{label}</p>
      <p className="text-primary font-medium">{value}</p>
    </div>
  );
}

function PlaceholderTab({ text }) {
  return (
    <div className="flex items-center justify-center py-16 text-sm text-secondary/40 border border-dashed border-secondary/20 rounded-lg">
      {text}
    </div>
  );
}