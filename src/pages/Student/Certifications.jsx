import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import StudentSidebar from '../../components/StudentSidebar';
import { Award, Download, Share2, Eye, BookOpen } from 'lucide-react';

// NOTE: mock data — no certificates endpoint exists on the backend yet.
// Once available (likely GET /students/:id/certificates), replace with a
// useEffect + axiosClient fetch, same pattern as other pages.
const CERTIFICATES = [
  {
    id: 'edp-njs-2025-51872', course: 'Node.js Fundamentals', instructor: 'Sarah Smith',
    category: 'Web Development', completedOn: 'May 18, 2025', score: 92,
  },
  {
    id: 'edp-py-2025-40211', course: 'Python Programming', instructor: 'Michael Lee',
    category: 'Programming', completedOn: 'May 10, 2025', score: 88,
  },
  {
    id: 'edp-fig-2025-33920', course: 'Figma for Beginners', instructor: 'David Brown',
    category: 'Design', completedOn: 'May 2, 2025', score: 95,
  },
];

export default function Certifications() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F7F5F2] font-body flex flex-col">
      <Navbar active="For Student" />
      <div className="flex flex-1 overflow-hidden">
        <StudentSidebar active="Certifications" />

        <main className="flex-1 px-8 py-6 overflow-y-auto">

          <h1 className="font-display text-2xl text-primary mb-1">Certifications</h1>
          <p className="text-secondary/60 text-sm mb-6">
            Certificates you've earned by completing courses.
          </p>

          {CERTIFICATES.length === 0 ? (
            <div className="bg-white rounded-xl border border-secondary/10 p-10 text-center">
              <Award size={32} className="text-secondary/30 mx-auto mb-3" />
              <p className="text-sm text-secondary/50">
                Complete a course to earn your first certificate.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CERTIFICATES.map((cert) => (
                <div key={cert.id} className="bg-white rounded-xl border border-secondary/10 overflow-hidden">
                  <div className="aspect-video bg-primary flex items-center justify-center relative">
                    <BookOpen size={26} className="text-tertiary" />
                    <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-quaternary/90 flex items-center justify-center">
                      <Award size={15} className="text-white" />
                    </span>
                  </div>
                  <div className="p-4">
                    <span className="inline-block text-xs bg-tertiary/15 text-tertiary px-2.5 py-0.5 rounded-full font-medium mb-2">
                      {cert.category}
                    </span>
                    <p className="text-sm font-semibold text-primary leading-tight mb-1">{cert.course}</p>
                    <p className="text-xs text-secondary/50 mb-3">By {cert.instructor}</p>

                    <div className="flex items-center justify-between text-xs text-secondary/60 mb-4">
                      <span>Completed {cert.completedOn}</span>
                      <span className="font-medium text-tertiary">{cert.score}%</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => navigate(`/student/certifications/${cert.id}`)}
                        className="flex-1 flex items-center justify-center gap-1.5 bg-primary text-white text-xs font-medium py-2 rounded-lg hover:bg-secondary transition"
                      >
                        <Eye size={13} /> View
                      </button>
                      <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-secondary/20 text-secondary/60">
                        <Download size={14} />
                      </button>
                      <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-secondary/20 text-secondary/60">
                        <Share2 size={14} />
                      </button>
                    </div>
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