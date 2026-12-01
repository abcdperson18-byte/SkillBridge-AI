import React from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowRight,
  Award,
  BookCheck,
  Calendar,
  CheckCircle2,
  Flame,
  FolderGit2,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COURSES } from '../data/coursesData';
import { DAILY_CHALLENGES } from '../data/projectsData';
import SkillIcon from '../components/SkillIcon';

export default function DashboardPage() {
  const { state, navigate, derivedMetrics, claimChallenge, updateProfile } = useApp();
  const {
    skillDevPct,
    ongoingCourses,
    recommendedCourses,
    levelInfo,
    completedLessonsCount,
    totalLessons,
  } = derivedMetrics;

  const dailyGoalTarget = state.profile.dailyGoalMinutes || 45;
  const dailyGoalPct = Math.min(100, Math.round((state.todayMinutes / dailyGoalTarget) * 100));

  const skillChartData = COURSES.map((course) => {
    const done = course.lessons.filter((l) => state.completedLessons.includes(l.id)).length;
    const pct = Math.round((done / course.lessons.length) * 100);
    return {
      name: course.title.split(' ')[0],
      fullName: course.title,
      progress: pct,
    };
  });

  const activeChallenge =
    DAILY_CHALLENGES.find((c) => !state.claimedChallenges.includes(c.id)) || DAILY_CHALLENGES[0];
  const challengeReady = activeChallenge.check(state);
  const challengeClaimed = state.claimedChallenges.includes(activeChallenge.id);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Greeting & Daily Goal Banner */}
      <section className="hc-card rounded-3xl border border-brand-100 bg-gradient-to-r from-brand-700 via-brand-600 to-ocean-600 p-6 sm:p-8 text-white shadow-soft">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                Level {levelInfo.level} · {levelInfo.title}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              Welcome back, {state.profile.name}!
            </h2>
            <p className="text-sm text-white/90 max-w-xl">
              Target Goal: <strong>{state.profile.careerGoal}</strong>. Keep building consistent daily
              habits to close your skill gaps.
            </p>
          </div>

          <div className="rounded-2xl bg-white/15 backdrop-blur-sm p-4 min-w-[260px] space-y-2.5 border border-white/20">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span>Daily Learning Goal</span>
              <span>
                {state.todayMinutes} / {dailyGoalTarget} min ({dailyGoalPct}%)
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/25">
              <div
                className="h-full rounded-full bg-amber-300 transition-all duration-500"
                style={{ width: `${dailyGoalPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-white/85">
              <span>Adjust target:</span>
              <div className="flex gap-1">
                {[30, 45, 60].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => updateProfile({ dailyGoalMinutes: mins })}
                    className={`rounded-lg px-2 py-0.5 font-semibold transition ${
                      dailyGoalTarget === mins
                        ? 'bg-white text-brand-700'
                        : 'bg-white/15 hover:bg-white/25'
                    }`}
                  >
                    {mins}m
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KPI Metrics Row */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="hc-card rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="hc-muted text-xs font-semibold text-slate-500">Completed Courses</span>
            <div className="rounded-xl bg-emerald-100 p-2 text-emerald-700">
              <BookCheck className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 font-display text-3xl font-extrabold">
            {state.completedCourses.length}{' '}
            <span className="text-sm font-medium text-slate-400">/ {COURSES.length}</span>
          </p>
          <p className="hc-muted mt-1 text-xs text-slate-500">
            {completedLessonsCount} of {totalLessons} lessons done
          </p>
        </div>

        <div className="hc-card rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="hc-muted text-xs font-semibold text-slate-500">Ongoing Courses</span>
            <div className="rounded-xl bg-ocean-100 p-2 text-ocean-700">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 font-display text-3xl font-extrabold">{ongoingCourses.length}</p>
          <p className="hc-muted mt-1 text-xs text-slate-500">
            {ongoingCourses.length ? 'Pick up right where you stopped' : 'Start any course below'}
          </p>
        </div>

        <div className="hc-card rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="hc-muted text-xs font-semibold text-slate-500">Skill Development</span>
            <div className="rounded-xl bg-brand-100 p-2 text-brand-700">
              <Target className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 font-display text-3xl font-extrabold">{skillDevPct}%</p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-600 to-ocean-600"
              style={{ width: `${skillDevPct}%` }}
            />
          </div>
        </div>

        <div className="hc-card rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="hc-muted text-xs font-semibold text-slate-500">Learning Streak</span>
            <div className="rounded-xl bg-amber-100 p-2 text-amber-600">
              <Flame className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 font-display text-3xl font-extrabold">{state.streak} Days</p>
          <p className="hc-muted mt-1 text-xs text-slate-500">
            {state.completedProjectIds.length} real-world{' '}
            {state.completedProjectIds.length === 1 ? 'project' : 'projects'} finished
          </p>
        </div>
      </section>

      {/* Interactive Charts Row */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="hc-card rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-base font-bold">Weekly Learning Momentum</h3>
              <p className="hc-muted text-xs text-slate-500">Study minutes &amp; XP earned this week</p>
            </div>
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">
              {state.xp} Total XP
            </span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={state.weeklyActivity}>
                <defs>
                  <linearGradient id="xpGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7117f5" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="#64748b" />
                <YAxis tick={{ fontSize: 12 }} stroke="#64748b" />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="xp"
                  name="XP Earned"
                  stroke="#7117f5"
                  strokeWidth={2.5}
                  fill="url(#xpGradient)"
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="hc-card rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-base font-bold">Skill Progress Across Courses</h3>
              <p className="hc-muted text-xs text-slate-500">Completion percentage per domain</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('courses')}
              className="text-xs font-bold text-brand-700 hover:underline"
            >
              Open Courses
            </button>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#64748b" />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} stroke="#64748b" />
                <Tooltip
                  formatter={(value) => [`${value}%`, 'Completion']}
                  labelFormatter={(_, payload) => payload?.[0]?.payload?.fullName || ''}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="progress" fill="#2563eb" radius={[8, 8, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Ongoing + Recommended + Daily Challenge */}
      <section className="grid gap-6 lg:grid-cols-3">
        {/* Ongoing & Completed Courses */}
        <div className="hc-card lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-bold">
                Recommended for Your Interests
              </h3>
              <p className="hc-muted text-xs text-slate-500">
                Based on: {state.profile.interests.join(', ') || 'All Skills'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('profile')}
              className="text-xs font-semibold text-ocean-700 hover:underline"
            >
              Edit Interests
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {recommendedCourses.slice(0, 4).map((course) => {
              const done = course.lessons.filter((l) =>
                state.completedLessons.includes(l.id)
              ).length;
              const pct = Math.round((done / course.lessons.length) * 100);
              const isCompleted = state.completedCourses.includes(course.id);

              return (
                <div
                  key={course.id}
                  className="hc-card flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${course.accent} text-white`}
                    >
                      <SkillIcon name={course.iconName} className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-display text-sm font-bold truncate">{course.title}</h4>
                      <p className="hc-muted text-xs text-slate-500">
                        {course.level} · {course.duration}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] font-semibold text-slate-600 hc-muted">
                      <span>{isCompleted ? 'Completed' : `${done}/${course.lessons.length} lessons`}</span>
                      <span>{pct}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-brand-600 to-ocean-600 transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate('courses', { courseId: course.id })}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white border border-slate-200 px-3 py-2 text-xs font-bold text-brand-700 hover:border-brand-400 hover:bg-brand-50 transition"
                  >
                    <span>{pct > 0 ? 'Continue Course' : 'Start Course'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Daily Challenge + Saved Study Plans */}
        <div className="space-y-6">
          <div className="hc-card rounded-2xl border border-brand-200 bg-gradient-to-br from-brand-50 to-white p-5 shadow-card space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-700">
                <Award className="h-4 w-4" /> Daily Learning Challenge
              </span>
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                +{activeChallenge.xpReward} XP
              </span>
            </div>
            <h4 className="font-display text-base font-bold">{activeChallenge.title}</h4>
            <p className="hc-muted text-xs text-slate-600">{activeChallenge.description}</p>
            {challengeClaimed ? (
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" /> Claimed today!
              </div>
            ) : challengeReady ? (
              <button
                type="button"
                onClick={() => claimChallenge(activeChallenge)}
                className="w-full rounded-xl bg-gradient-to-r from-brand-600 to-ocean-600 py-2.5 text-xs font-bold text-white hover:opacity-95 transition"
              >
                Claim +{activeChallenge.xpReward} XP Reward
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigate('courses')}
                className="w-full rounded-xl border border-brand-300 bg-white py-2 text-xs font-bold text-brand-700 hover:bg-brand-50 transition"
              >
                Complete Requirement to Claim
              </button>
            )}
          </div>

          <div className="hc-card rounded-2xl border border-slate-200 bg-white p-5 shadow-card space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-display text-sm font-bold">
                <Calendar className="h-4 w-4 text-ocean-600" /> Saved AI Study Plans
              </span>
              <button
                type="button"
                onClick={() => navigate('assistant')}
                className="text-xs font-bold text-brand-700 hover:underline"
              >
                + New Plan
              </button>
            </div>
            {state.savedStudyPlans.length === 0 ? (
              <p className="hc-muted text-xs text-slate-500">
                No AI study plans saved yet. Generate a personalized schedule in the AI Assistant!
              </p>
            ) : (
              <ul className="space-y-2">
                {state.savedStudyPlans.slice(0, 3).map((plan) => (
                  <li
                    key={plan.id}
                    className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs space-y-1"
                  >
                    <p className="font-bold text-slate-800">{plan.title}</p>
                    <p className="text-slate-500">{plan.days?.length || 0}-day roadmap</p>
                  </li>
                ))}
              </ul>
            )}

            <button
              type="button"
              onClick={() => navigate('projects')}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 py-2.5 text-xs font-bold text-white hover:bg-slate-800 transition"
            >
              <FolderGit2 className="h-4 w-4" />
              <span>Go to Project Lab</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
