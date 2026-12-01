import React, { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  Loader2,
  Map,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COURSES, SKILL_CATEGORIES } from '../data/coursesData';
import { generateAiCareerGuidance } from '../services/api';
import AiStatusBanner from '../components/AiStatusBanner';

export default function CareerPage() {
  const {
    state,
    updateProfile,
    saveCareerGuidance,
    recordAiInteraction,
    navigate,
    speak,
  } = useApp();

  const [interests, setInterests] = useState(state.profile.interests || []);
  const [currentSkills, setCurrentSkills] = useState(state.profile.currentSkills || []);
  const [experienceLevel, setExperienceLevel] = useState(
    state.profile.experienceLevel || 'Beginner'
  );
  const [careerGoal, setCareerGoal] = useState(state.profile.careerGoal || '');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const guidance = state.careerGuidance;

  const toggleItem = (list, setList, value) => {
    setList((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const completedCourseTitles = COURSES.filter((c) =>
    state.completedCourses.includes(c.id)
  ).map((c) => c.title);

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    updateProfile({ interests, currentSkills, experienceLevel, careerGoal });

    try {
      const data = await generateAiCareerGuidance({
        interests,
        currentSkills,
        completedCourses: completedCourseTitles,
        experienceLevel,
        careerGoal,
      });
      saveCareerGuidance(data.guidance);
      recordAiInteraction();
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Configuration Form */}
      <form
        onSubmit={handleGenerate}
        className="hc-card rounded-3xl border border-slate-200 bg-white p-6 shadow-card space-y-5"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-extrabold flex items-center gap-2">
              <Compass className="h-5 w-5 text-brand-600" />
              <span>AI Career Guidance &amp; Skill Gap Analyzer</span>
            </h2>
            <p className="hc-muted text-xs sm:text-sm text-slate-600">
              Select your interests, existing skills, and goals to get dynamic career recommendations
              and a personalized roadmap from Gemini AI.
            </p>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-brand-600 to-ocean-600 px-6 py-3 text-xs font-bold text-white shadow-glow hover:opacity-95 disabled:opacity-60 transition"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            <span>{loading ? 'Analyzing Career Fit...' : 'Generate Career Roadmap'}</span>
          </button>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-700 hc-muted">Your Interests</p>
            <div className="flex flex-wrap gap-2">
              {SKILL_CATEGORIES.map((skill) => {
                const active = interests.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleItem(interests, setInterests, skill)}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? 'border-brand-600 bg-brand-600 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-brand-300'
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-700 hc-muted">Skills You Already Have</p>
            <div className="flex flex-wrap gap-2">
              {SKILL_CATEGORIES.map((skill) => {
                const active = currentSkills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleItem(currentSkills, setCurrentSkills, skill)}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? 'border-ocean-600 bg-ocean-600 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-ocean-300'
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="career-goal-input" className="block text-xs font-bold mb-1">
              Target Career Goal or Dream Role
            </label>
            <input
              id="career-goal-input"
              type="text"
              value={careerGoal}
              onChange={(e) => setCareerGoal(e.target.value)}
              placeholder="e.g., AI Product Engineer, Data Analyst, Growth Marketer"
              className="hc-input w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label htmlFor="career-exp-select" className="block text-xs font-bold mb-1">
              Current Experience Level
            </label>
            <select
              id="career-exp-select"
              value={experienceLevel}
              onChange={(e) => setExperienceLevel(e.target.value)}
              className="hc-input w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Job-Seeking Graduate</option>
            </select>
          </div>
        </div>
      </form>

      {error && <AiStatusBanner error={error} />}

      {/* Generated Career Guidance Results */}
      {guidance ? (
        <div className="space-y-6">
          {/* Summary */}
          <section className="hc-card rounded-3xl border border-brand-200 bg-gradient-to-r from-brand-50 via-white to-ocean-50 p-6 shadow-card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
                Personalized Career Assessment
              </span>
              <p className="text-sm sm:text-base font-medium text-slate-800">{guidance.summary}</p>
            </div>
            <button
              type="button"
              onClick={() => speak(guidance.summary, 'career-summary')}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-brand-200 bg-white px-3.5 py-2 text-xs font-bold text-brand-700 hover:bg-brand-50"
            >
              <Volume2 className="h-4 w-4" />
              <span>Read Aloud</span>
            </button>
          </section>

          {/* Recommended Career Paths */}
          <section className="space-y-3">
            <h3 className="font-display text-lg font-bold flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-brand-600" />
              <span>Recommended Career Paths</span>
            </h3>
            <div className="grid gap-5 lg:grid-cols-3">
              {(guidance.recommendedCareers || []).map((career, idx) => (
                <div
                  key={idx}
                  className="hc-card flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-card space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-bold text-emerald-800">
                        {career.matchScore}% Match
                      </span>
                      <span className="text-[11px] font-semibold text-ocean-700">
                        {career.demand}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-display text-lg font-extrabold">{career.title}</h4>
                      <p className="text-xs font-medium text-slate-500 hc-muted mt-0.5">
                        {career.salaryRange}
                      </p>
                      <p className="hc-muted mt-2 text-xs text-slate-600 leading-relaxed">
                        {career.whyItFits}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-[11px] font-bold text-slate-700 hc-muted">
                        Required Employer Skills:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {(career.requiredSkills || []).map((sk, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-700"
                          >
                            <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 space-y-1">
                      <p className="text-[11px] font-bold text-amber-800 flex items-center gap-1">
                        <AlertCircle className="h-3.5 w-3.5" /> Missing Skills (Focus Areas):
                      </p>
                      <p className="text-xs font-medium text-amber-900">
                        {(career.missingSkills || []).join(' · ') || 'Great alignment!'}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Skill Gap Chart & Learning Resources */}
          <section className="grid gap-6 lg:grid-cols-12">
            <div className="hc-card lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
              <div>
                <h3 className="font-display text-lg font-bold">Skill Gap Analysis</h3>
                <p className="hc-muted text-xs text-slate-500">
                  Your estimated readiness vs. employer hiring bar
                </p>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={guidance.skillGapRadar || []} layout="vertical" margin={{ left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
                    <YAxis dataKey="skill" type="category" width={115} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="currentLevel" name="Current Level" fill="#7117f5" radius={[0, 6, 6, 0]} isAnimationActive={false} />
                    <Bar dataKey="targetLevel" name="Target Job Level" fill="#93c5fd" radius={[0, 6, 6, 0]} isAnimationActive={false} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="hc-card lg:col-span-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
              <h3 className="font-display text-lg font-bold flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-ocean-600" />
                <span>Recommended Resources</span>
              </h3>
              <div className="space-y-3">
                {(guidance.resources || []).map((res, idx) => (
                  <div
                    key={idx}
                    className="hc-card rounded-2xl border border-slate-200 bg-slate-50 p-3.5 space-y-1"
                  >
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="text-brand-700">{res.type}</span>
                      <span className="text-slate-500">{res.targetSkill}</span>
                    </div>
                    <p className="font-display text-sm font-bold">{res.title}</p>
                    <p className="hc-muted text-xs text-slate-600">{res.description}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('courses')}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-600 py-2.5 text-xs font-bold text-white hover:bg-brand-700"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('projects')}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  <span>Project Lab</span>
                </button>
              </div>
            </div>
          </section>

          {/* Personalized 3-Phase Career Roadmap */}
          <section className="hc-card rounded-3xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
            <h3 className="font-display text-lg font-bold flex items-center gap-2">
              <Map className="h-5 w-5 text-brand-600" />
              <span>Personalized Career Roadmap</span>
            </h3>
            <div className="grid gap-4 md:grid-cols-3">
              {(guidance.roadmap || []).map((step, idx) => (
                <div
                  key={idx}
                  className="hc-card rounded-2xl border border-brand-100 bg-gradient-to-b from-brand-50/60 to-white p-5 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-brand-600 px-3 py-0.5 text-xs font-bold text-white">
                      {step.phase}
                    </span>
                    <span className="text-xs font-semibold text-ocean-700">{step.timeframe}</span>
                  </div>
                  <h4 className="font-display text-base font-bold">{step.title}</h4>
                  <ul className="space-y-1.5 text-xs text-slate-700 hc-muted">
                    {(step.milestones || []).map((m, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 shrink-0 text-emerald-600" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : (
        <div className="hc-card flex min-h-[300px] flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white/80 p-8 text-center">
          <Compass className="h-10 w-10 text-brand-400 mb-3" />
          <h4 className="font-display text-lg font-bold">Discover Your Best-Fit Career Roadmap</h4>
          <p className="hc-muted mt-1 max-w-md text-xs text-slate-500">
            Select your interests and click "Generate Career Roadmap" above. Gemini AI will identify
            matching roles, missing skills, and a 3-phase action plan.
          </p>
        </div>
      )}
    </div>
  );
}
