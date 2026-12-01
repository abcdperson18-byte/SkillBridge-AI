import React from 'react';
import {
  Accessibility,
  ArrowRight,
  BookOpen,
  Bot,
  Briefcase,
  CheckCircle2,
  Compass,
  FolderGit2,
  Layers,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Volume2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COURSES } from '../data/coursesData';
import SkillIcon from '../components/SkillIcon';

const PROBLEMS_AND_SOLUTIONS = [
  {
    problem: 'Traditional learning is often theoretical.',
    solution:
      'Interactive lessons paired immediately with hands-on practical exercises, real-world projects, and instant AI feedback.',
    targetPage: 'courses',
    cta: 'Try Practical Courses',
    icon: BookOpen,
  },
  {
    problem: 'Students lack practical industry skills.',
    solution:
      'Project Lab provides Beginner, Intermediate, and Advanced portfolio deliverables plus Gemini-generated custom project briefs.',
    targetPage: 'projects',
    cta: 'Open Project Lab',
    icon: FolderGit2,
  },
  {
    problem: 'Many students do not know which skills employers need.',
    solution:
      'AI Career Guidance maps target roles against your current skills to expose exact skill gaps and market expectations.',
    targetPage: 'career',
    cta: 'Analyze Skill Gaps',
    icon: Target,
  },
  {
    problem: 'Learning resources are not always accessible.',
    solution:
      'Built-in Text-to-Speech read-aloud, text resizing (100%–125%), High Contrast mode, beginner tips, and full keyboard support.',
    action: 'accessibility',
    cta: 'Open Accessibility Studio',
    icon: Accessibility,
  },
  {
    problem: 'Students struggle to identify suitable career paths.',
    solution:
      'Gemini AI matches your interests and completed courses to high-fit career tracks and builds a step-by-step roadmap.',
    targetPage: 'career',
    cta: 'Explore Career Roadmaps',
    icon: Compass,
  },
];

export default function HomePage() {
  const { state, navigate, setAccessibilityDrawerOpen, derivedMetrics, speak } = useApp();

  return (
    <div className="space-y-12 pb-8 animate-fade-in">
      {/* Hero Section */}
      <section className="hc-card relative overflow-hidden rounded-3xl border border-brand-100 bg-white bg-hero-mesh p-6 sm:p-10 lg:p-12 shadow-soft">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-xs font-bold text-brand-700">
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI-Powered Skill &amp; Career Acceleration</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Learn Smarter. Build Skills.{' '}
              <span className="bg-gradient-to-r from-brand-600 to-ocean-600 bg-clip-text text-transparent">
                Shape Your Future.
              </span>
            </h2>

            <p className="hc-muted max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed">
              Your AI-powered learning companion that transforms education into practical skills and
              career opportunities.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => navigate('dashboard')}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-brand-600 to-ocean-600 px-6 py-3.5 text-sm font-bold text-white shadow-glow hover:opacity-95 transition"
              >
                <span>Start Learning</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => navigate('courses')}
                className="hc-card inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 hover:border-brand-300 hover:text-brand-700 transition"
              >
                <span>Explore Skills</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  speak(
                    'Welcome to SkillBridge AI. Learn Smarter. Build Skills. Shape Your Future. Your AI-powered learning companion that transforms education into practical skills and career opportunities.',
                    'hero-intro'
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-2xl px-4 py-3 text-xs font-semibold text-brand-700 hover:bg-brand-50 transition"
                aria-label="Listen to SkillBridge AI introduction"
              >
                <Volume2 className="h-4 w-4" />
                <span>Listen</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-slate-500 hc-muted">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" /> 8 Career-Ready Courses
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Real Gemini AI Mentor
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Inclusive Accessibility Built-In
              </span>
            </div>
          </div>

          {/* Interactive SaaS Preview Panel */}
          <div className="lg:col-span-5">
            <div className="hc-card rounded-3xl border border-slate-200/80 bg-white/95 p-5 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="hc-muted text-xs font-medium text-slate-500">Live Learner Snapshot</p>
                  <p className="font-display text-base font-bold">{state.profile.name}</p>
                </div>
                <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-700">
                  {state.xp} XP
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-brand-50/70 p-3.5 border border-brand-100">
                  <p className="text-xs font-medium text-brand-700">Skill Mastery</p>
                  <p className="font-display text-2xl font-extrabold text-brand-800">
                    {derivedMetrics.skillDevPct}%
                  </p>
                </div>
                <div className="rounded-2xl bg-ocean-50/70 p-3.5 border border-ocean-100">
                  <p className="text-xs font-medium text-ocean-700">Projects Shipped</p>
                  <p className="font-display text-2xl font-extrabold text-ocean-800">
                    {state.completedProjectIds.length}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-600 hc-muted">Quick Launch Modules</p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'AI Tutor', page: 'assistant', icon: Bot },
                    { label: 'Practice Quiz', page: 'practice', icon: Target },
                    { label: 'Project Lab', page: 'projects', icon: FolderGit2 },
                    { label: 'Career Map', page: 'career', icon: Compass },
                  ].map((q) => {
                    const Icon = q.icon;
                    return (
                      <button
                        key={q.page}
                        type="button"
                        onClick={() => navigate(q.page)}
                        className="hc-card flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2.5 text-xs font-semibold text-slate-700 hover:border-brand-400 hover:bg-brand-50 hover:text-brand-700 transition"
                      >
                        <Icon className="h-4 w-4 text-brand-600" />
                        <span>{q.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8 Skills Strip */}
      <section className="space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="font-display text-2xl font-bold">In-Demand Skill Tracks</h3>
            <p className="hc-muted text-sm text-slate-600">
              Structured lessons, hands-on exercises, and assessments across 8 career domains.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('courses')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:underline"
          >
            <span>Browse all courses</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COURSES.map((course) => (
            <button
              key={course.id}
              type="button"
              onClick={() => navigate('courses', { courseId: course.id })}
              className="hc-card group rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-card hover:border-brand-300 hover:shadow-soft transition-all"
            >
              <div
                className={`mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${course.accent} text-white shadow-sm group-hover:scale-105 transition`}
              >
                <SkillIcon name={course.iconName} className="h-5 w-5" />
              </div>
              <h4 className="font-display text-base font-bold group-hover:text-brand-700 transition">
                {course.title}
              </h4>
              <p className="hc-muted mt-1 text-xs text-slate-500 line-clamp-2">{course.tagline}</p>
              <div className="mt-3 flex items-center justify-between text-[11px] font-semibold text-slate-500 hc-muted">
                <span>{course.lessons.length} lessons</span>
                <span className="text-brand-600 group-hover:translate-x-0.5 transition">Open →</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Hackathon Presentation Section: Why SkillBridge AI? */}
      <section
        id="why-skillbridge"
        className="hc-card rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-card space-y-8"
      >
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-ocean-50 border border-ocean-200 px-3 py-1 text-xs font-bold text-ocean-700">
            <Lightbulb className="h-3.5 w-3.5" />
            <span>Hackathon Innovation Spotlight</span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold">Why SkillBridge AI?</h3>
          <p className="hc-muted text-sm sm:text-base text-slate-600">
            Millions of students graduate with theoretical knowledge yet struggle to land jobs. Here
            is how SkillBridge AI closes the gap between classrooms and real careers.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PROBLEMS_AND_SOLUTIONS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="hc-card flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-4 hover:border-brand-300 transition"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-bold text-rose-700">
                      Problem #{idx + 1}
                    </span>
                    <div className="rounded-xl bg-brand-100 p-2 text-brand-700">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <p className="font-display text-base font-bold text-slate-900">{item.problem}</p>
                  <div className="rounded-xl bg-white p-3.5 border border-emerald-100 hc-card">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 mb-1">
                      SkillBridge AI Solution
                    </p>
                    <p className="hc-muted text-xs text-slate-600 leading-relaxed">{item.solution}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    item.action === 'accessibility'
                      ? setAccessibilityDrawerOpen(true)
                      : navigate(item.targetPage)
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-700 hover:underline"
                >
                  <span>{item.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}

          {/* Platform Architecture / Trust Card */}
          <div className="rounded-2xl bg-gradient-to-br from-brand-700 via-brand-600 to-ocean-600 p-6 text-white flex flex-col justify-between space-y-4 shadow-soft">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                <ShieldCheck className="h-4 w-4" />
                <span>Secure &amp; Ready to Scale</span>
              </div>
              <h4 className="font-display text-xl font-bold">
                Built for Real-World Impact
              </h4>
              <ul className="space-y-2 text-xs text-white/90">
                <li className="flex items-center gap-2">
                  <Layers className="h-4 w-4 shrink-0" /> Secure Express backend keeps Gemini API keys hidden
                </li>
                <li className="flex items-center gap-2">
                  <Trophy className="h-4 w-4 shrink-0" /> Gamified streaks, XP &amp; badges sustain momentum
                </li>
                <li className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4 shrink-0" /> Portfolio projects map directly to employer demands
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => navigate('assistant')}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-brand-700 hover:bg-brand-50 transition"
            >
              <Bot className="h-4 w-4" />
              <span>Chat with SkillBridge AI</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
