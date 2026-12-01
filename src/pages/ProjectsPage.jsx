import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  FolderGit2,
  Loader2,
  PlusCircle,
  Search,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SKILL_CATEGORIES } from '../data/coursesData';
import { generateAiProjects, generateAiSolution } from '../services/api';
import AiStatusBanner from '../components/AiStatusBanner';

const DIFFICULTY_STYLES = {
  Beginner: 'bg-emerald-100 text-emerald-800',
  Intermediate: 'bg-blue-100 text-blue-800',
  Advanced: 'bg-purple-100 text-purple-800',
};

export default function ProjectsPage() {
  const {
    state,
    derivedMetrics,
    toggleProjectComplete,
    addCustomProject,
    recordAiInteraction,
    pushToast,
  } = useApp();

  const [search, setSearch] = useState('');
  const [skillFilter, setSkillFilter] = useState('All');
  const [difficultyFilter, setDifficultyFilter] = useState('All');

  // AI Project Generator state
  const [genSkill, setGenSkill] = useState(state.profile.interests[0] || 'Programming');
  const [genDifficulty, setGenDifficulty] = useState('Beginner');
  const [genLoading, setGenLoading] = useState(false);
  const [genError, setGenError] = useState(null);
  const [aiIdeas, setAiIdeas] = useState([]);
  const [projectSolutions, setProjectSolutions] = useState({});
  const [solutionLoadingId, setSolutionLoadingId] = useState(null);
  const [solutionError, setSolutionError] = useState(null);

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return derivedMetrics.allProjects.filter((p) => {
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.skill.toLowerCase().includes(q) ||
        (p.tools || []).some((t) => t.toLowerCase().includes(q)) ||
        (p.objectives || []).some((o) => o.toLowerCase().includes(q));
      const matchesSkill = skillFilter === 'All' || p.skill === skillFilter;
      const matchesDiff = difficultyFilter === 'All' || p.difficulty === difficultyFilter;
      return matchesSearch && matchesSkill && matchesDiff;
    });
  }, [derivedMetrics.allProjects, search, skillFilter, difficultyFilter]);

  const handleGenerateProjects = async (e) => {
    e.preventDefault();
    setGenLoading(true);
    setGenError(null);
    try {
      const data = await generateAiProjects({
        skill: genSkill,
        difficulty: genDifficulty,
        interests: state.profile.interests,
        goal: state.profile.careerGoal,
      });
      setAiIdeas(data.projects || []);
      recordAiInteraction();
    } catch (err) {
      setGenError(err);
    } finally {
      setGenLoading(false);
    }
  };

  const handleGenerateProjectSolution = async (project) => {
    setSolutionLoadingId(project.id);
    setSolutionError(null);
    try {
      const data = await generateAiSolution({
        title: project.title,
        skill: project.skill,
        difficulty: project.difficulty,
        promptText: `${project.description}\nObjectives: ${(project.objectives || []).join('; ')}`,
      });
      setProjectSolutions((prev) => ({ ...prev, [project.id]: data.solution }));
      recordAiInteraction();
    } catch (err) {
      setSolutionError(err);
    } finally {
      setSolutionLoadingId(null);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* AI Project Idea Generator Panel */}
      <section className="hc-card rounded-3xl border border-brand-100 bg-gradient-to-br from-brand-50 via-white to-ocean-50 p-6 shadow-card space-y-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-700">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Gemini AI Project Generator</span>
            </div>
            <h2 className="font-display text-xl font-extrabold">
              Build Real-World Portfolio Projects
            </h2>
            <p className="hc-muted text-xs sm:text-sm text-slate-600">
              Generate fresh industry-style project ideas tailored to your chosen skill and level,
              or complete curated projects below.
            </p>
          </div>

          <form onSubmit={handleGenerateProjects} className="flex flex-wrap items-end gap-2.5">
            <div>
              <label htmlFor="proj-gen-skill" className="block text-[11px] font-bold mb-1">
                Skill Track
              </label>
              <select
                id="proj-gen-skill"
                value={genSkill}
                onChange={(e) => setGenSkill(e.target.value)}
                className="hc-input rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold"
              >
                {SKILL_CATEGORIES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="proj-gen-diff" className="block text-[11px] font-bold mb-1">
                Difficulty
              </label>
              <select
                id="proj-gen-diff"
                value={genDifficulty}
                onChange={(e) => setGenDifficulty(e.target.value)}
                className="hc-input rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold"
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={genLoading}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-ocean-600 px-5 py-2.5 text-xs font-bold text-white hover:opacity-95 disabled:opacity-60 transition"
            >
              {genLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              <span>{genLoading ? 'Generating...' : 'Generate Project Ideas'}</span>
            </button>
          </form>
        </div>

        {genError && <AiStatusBanner error={genError} />}

        {aiIdeas.length > 0 && (
          <div className="grid gap-4 pt-2 md:grid-cols-3">
            {aiIdeas.map((idea, idx) => (
              <div
                key={idx}
                className="hc-card flex flex-col justify-between rounded-2xl border border-brand-200 bg-white p-4 shadow-sm space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span className="text-brand-700">{idea.skill}</span>
                    <span className={`rounded-full px-2 py-0.5 ${DIFFICULTY_STYLES[idea.difficulty] || 'bg-slate-100'}`}>
                      {idea.difficulty}
                    </span>
                  </div>
                  <h4 className="font-display text-sm font-bold">{idea.title}</h4>
                  <p className="hc-muted text-xs text-slate-600">{idea.description}</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addCustomProject(idea);
                    setAiIdeas((prev) => prev.filter((_, i) => i !== idx));
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-600 py-2 text-xs font-bold text-white hover:bg-brand-700"
                >
                  <PlusCircle className="h-3.5 w-3.5" />
                  <span>Add to My Project Lab</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Filters & Completion Stats */}
      <section className="hc-card rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
        <div className="grid gap-3 md:grid-cols-12 items-center">
          <div className="relative md:col-span-5">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects by skill, tool, or title..."
              aria-label="Search projects"
              className="hc-input w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm"
            />
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter projects by skill"
              value={skillFilter}
              onChange={(e) => setSkillFilter(e.target.value)}
              className="hc-input w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm"
            >
              <option value="All">All Skills</option>
              {SKILL_CATEGORIES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Filter projects by difficulty"
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className="hc-input w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm"
            >
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          <div className="md:col-span-2 text-right text-xs font-bold text-brand-700">
            Completed: {state.completedProjectIds.length} / {derivedMetrics.allProjects.length}
          </div>
        </div>
      </section>

      {/* Project Cards */}
      {solutionError && <AiStatusBanner error={solutionError} />}
      <div className="grid gap-5 md:grid-cols-2">
        {filteredProjects.map((project) => {
          const isDone = state.completedProjectIds.includes(project.id);
          return (
            <article
              key={project.id}
              className={`hc-card flex flex-col justify-between rounded-3xl border bg-white p-6 shadow-card space-y-4 transition ${
                isDone ? 'border-emerald-300 bg-emerald-50/20' : 'border-slate-200'
              }`}
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-brand-100 px-3 py-0.5 text-[11px] font-bold text-brand-700">
                      {project.skill}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        DIFFICULTY_STYLES[project.difficulty] || 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {project.difficulty}
                    </span>
                    {project.isAiGenerated && (
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                        AI Generated
                      </span>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hc-muted">
                    <Clock className="h-3.5 w-3.5" /> {project.estimatedHours} hrs
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-lg font-extrabold flex items-center gap-2">
                    <FolderGit2 className="h-5 w-5 text-brand-600 shrink-0" />
                    <span>{project.title}</span>
                  </h3>
                  <p className="hc-muted mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4 space-y-1.5 hc-card">
                  <p className="text-xs font-bold text-slate-700">Learning Objectives:</p>
                  <ul className="space-y-1 text-xs text-slate-600 hc-muted">
                    {(project.objectives || []).map((obj, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 shrink-0 text-ocean-600" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-[11px]">
                  <span className="inline-flex items-center gap-1 font-bold text-slate-600 hc-muted">
                    <Wrench className="h-3.5 w-3.5" /> Tools:
                  </span>
                  {(project.tools || []).map((t, idx) => (
                    <span key={idx} className="rounded-lg bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={() => handleGenerateProjectSolution(project)}
                  disabled={solutionLoadingId === project.id}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-brand-300 bg-brand-50 py-3 px-3 text-xs font-bold text-brand-800 hover:bg-brand-100 disabled:opacity-60 transition"
                >
                  {solutionLoadingId === project.id ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="h-4 w-4" />
                  )}
                  <span>
                    {solutionLoadingId === project.id ? 'Generating...' : 'Generate AI Solution'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    toggleProjectComplete(project.id);
                    if (!isDone) pushToast(`Project completed: ${project.title} (+100 XP)!`);
                  }}
                  className={`flex-1 inline-flex items-center justify-center gap-2 rounded-xl py-3 px-3 text-xs font-bold transition ${
                    isDone
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'bg-gradient-to-r from-brand-600 to-ocean-600 text-white hover:opacity-95'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{isDone ? 'Completed ✓ (Undo)' : 'Mark Completed (+100 XP)'}</span>
                </button>
              </div>

              {projectSolutions[project.id] && (
                <div className="rounded-2xl border border-ocean-200 bg-ocean-50/70 p-4 space-y-2 text-xs hc-card">
                  <p className="font-display text-sm font-bold text-ocean-900">
                    AI Solution Blueprint: {projectSolutions[project.id].title}
                  </p>
                  <p className="text-slate-700 hc-muted">
                    {projectSolutions[project.id].approachSummary}
                  </p>
                  <ol className="list-decimal list-inside space-y-1 text-slate-800 hc-muted">
                    {(projectSolutions[project.id].steps || []).map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                  <pre className="rounded-xl bg-white border border-ocean-100 p-3 text-[11px] text-slate-800 whitespace-pre-wrap overflow-x-auto">
                    {projectSolutions[project.id].exampleSolution}
                  </pre>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
