import { useState } from 'react';
import { Award, BookOpen, Mail, MapPin, Send, Users } from 'lucide-react';
import { FACULTY_MENTORS, STUDENT_COORDINATORS } from '../data/clubData';

const TEAM_TABS = [
  { id: 'all', label: 'All Team (17)' },
  { id: 'faculty', label: 'Faculty Mentors (7)' },
  { id: 'student', label: 'Student Coordinators (10)' },
];

export default function TeamSection({ onScrollTo }) {
  const [teamTab, setTeamTab] = useState('all');

  const showFaculty = teamTab === 'all' || teamTab === 'faculty';
  const showStudents = teamTab === 'all' || teamTab === 'student';

  return (
    <section id="team" className="py-24 lg:py-32 section-alt border-t relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill theme-accent font-semibold text-xs font-mono shadow-sm">
              THE PEOPLE BEHIND AIML STUDENT CLUB • MED MNNIT
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold theme-text-primary">
              Our <span className="text-gradient-teal">Faculty Mentors &amp; Student Leads</span>
            </h2>
            <p className="theme-text-secondary leading-relaxed text-sm sm:text-base max-w-2xl">
              Meet the faculty advisors and student coordinators driving computational intelligence and AI/ML
              initiatives in the Department of Mechanical Engineering at MNNIT Allahabad.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {TEAM_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setTeamTab(tab.id)}
                className={`team-tab-btn px-3.5 py-2 rounded-xl text-xs font-mono transition ${
                  teamTab === tab.id ? 'glass-btn-primary font-bold' : 'glass-btn-secondary'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {showFaculty && (
          <div id="facultySectionBlock" className="space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-widest theme-text-primary glass-pill px-4 py-2.5 rounded-xl inline-flex items-center gap-2 shadow-sm">
              <Award className="w-4 h-4 theme-warm" />
              <span>Faculty Mentors — Dept. of Mechanical Engineering, MNNIT Allahabad</span>
            </h3>
            <div id="facultyGrid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 perspective-scene">
              {FACULTY_MENTORS.map((f) => (
                <div key={f.name} className="glass-panel tilt-3d-card rounded-xl p-4 space-y-1.5">
                  <div className="flex items-center justify-between tilt-3d-pop">
                    <span className="px-2 py-0.5 rounded glass-pill theme-warm font-mono text-[10px] uppercase font-semibold">
                      {f.role}
                    </span>
                    <span className="text-xs font-mono theme-text-muted">MED • MNNIT</span>
                  </div>
                  <div className="font-display font-bold text-base theme-text-primary pt-1 tilt-3d-pop">{f.name}</div>
                  <div className="text-[11px] font-mono theme-text-muted tilt-3d-pop">{f.dept}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {showStudents && (
          <div id="studentsSectionBlock" className="space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-widest theme-text-primary glass-pill px-4 py-2.5 rounded-xl inline-flex items-center gap-2 shadow-sm">
              <Users className="w-4 h-4 theme-accent" />
              <span>Student Coordinators &amp; Core Leads</span>
            </h3>
            <div id="studentGrid" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 perspective-scene">
              {STUDENT_COORDINATORS.map((s) => {
                const initials = s.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2);
                return (
                  <div key={s.name} className="glass-panel tilt-3d-card rounded-xl p-4 flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl glass-nested border border-white/25 flex items-center justify-center font-display font-bold text-sm theme-accent shrink-0 tilt-3d-pop">
                      {initials}
                    </div>
                    <div className="space-y-1 tilt-3d-pop">
                      <div className="font-display font-bold text-sm theme-text-primary">{s.name}</div>
                      <div className="text-[11px] font-mono theme-accent">{s.role}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="animated-border-card mt-8">
          <div className="card-inner p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <span className="text-xs font-mono uppercase tracking-widest theme-accent">
                  // CONNECT WITH US • AIML STUDENT CLUB MNNIT
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold theme-text-primary">
                  Collaborate on SciML research, robotics builds, or mentoring sessions at MNNIT.
                </h3>
                <p className="theme-text-secondary text-sm sm:text-base">
                  Connect with Mechanical &amp; Production Engineering peers building real-world SciML, robotics, and
                  deep learning systems at MNNIT Campus.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono theme-text-muted">
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-4 h-4 theme-accent" /> aiml.taskforce@gmail.com
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 theme-warm" /> Dept. of Mechanical Engineering, MNNIT Campus, Prayagraj
                  </span>
                </div>
              </div>
              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
                <a
                  href="mailto:aiml.taskforce@gmail.com?subject=AIML%20Student%20Club%20MNNIT%20Inquiry"
                  className="w-full py-3.5 px-6 rounded-xl glass-btn-primary font-display font-semibold text-sm text-center flex items-center justify-center gap-2 transition"
                >
                  <Send className="w-4 h-4" />
                  <span>Email aiml.taskforce@gmail.com</span>
                </a>
                <button
                  onClick={() => onScrollTo('resources')}
                  className="nav-scroll-btn w-full py-3 px-6 rounded-xl glass-btn-secondary font-mono text-xs text-center flex items-center justify-center gap-2 transition"
                >
                  <BookOpen className="w-4 h-4 theme-warm" />
                  <span>Explore Learning Resources Hub</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
