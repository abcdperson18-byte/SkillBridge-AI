import React, { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  CheckCircle2,
  Loader2,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
  Volume2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COURSES, SKILL_CATEGORIES } from '../data/coursesData';
import { generateAiQuiz } from '../services/api';
import AiStatusBanner from '../components/AiStatusBanner';

export default function PracticePage() {
  const { state, recordQuizAttempt, recordAiInteraction, speak } = useApp();

  const [mode, setMode] = useState('builtin');
  const [selectedBuiltinId, setSelectedBuiltinId] = useState(COURSES[0].id);

  // AI Quiz Generator state
  const [aiTopic, setAiTopic] = useState('JavaScript Async/Await & APIs');
  const [aiDifficulty, setAiDifficulty] = useState('Beginner');
  const [aiCount, setAiCount] = useState(5);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState(null);
  const [generatedQuiz, setGeneratedQuiz] = useState(null);

  // Active Quiz Runner state
  const [answers, setAnswers] = useState({});
  const [submittedResult, setSubmittedResult] = useState(null);

  const activeQuiz =
    mode === 'builtin'
      ? (() => {
          const c = COURSES.find((item) => item.id === selectedBuiltinId) || COURSES[0];
          return {
            title: `${c.title} Skill Check`,
            topic: c.title,
            courseId: c.id,
            difficulty: c.level,
            questions: c.quiz,
          };
        })()
      : generatedQuiz;

  const resetRunner = () => {
    setAnswers({});
    setSubmittedResult(null);
  };

  const handleGenerateAiQuiz = async (e) => {
    e.preventDefault();
    setAiLoading(true);
    setAiError(null);
    resetRunner();
    try {
      const data = await generateAiQuiz({
        topic: aiTopic,
        difficulty: aiDifficulty,
        count: aiCount,
      });
      setGeneratedQuiz(data.quiz);
      recordAiInteraction();
    } catch (err) {
      setAiError(err);
    } finally {
      setAiLoading(false);
    }
  };

  const handleGradeQuiz = () => {
    if (!activeQuiz || !activeQuiz.questions?.length) return;
    let score = 0;
    activeQuiz.questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) score += 1;
    });
    const total = activeQuiz.questions.length;
    const percentage = Math.round((score / total) * 100);
    setSubmittedResult({ score, total, percentage });
    recordQuizAttempt({
      title: activeQuiz.title,
      topic: activeQuiz.topic,
      courseId: activeQuiz.courseId || null,
      score,
      total,
      percentage,
    });
  };

  const chartData = state.practiceHistory
    .slice(0, 7)
    .reverse()
    .map((h, idx) => ({
      attempt: `#${idx + 1}`,
      score: h.percentage,
      title: h.topic,
    }));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Mode Switch */}
      <section className="hc-card flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setMode('builtin');
              resetRunner();
            }}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-shadow ${
              mode === 'builtin'
                ? 'bg-brand-600 bg-gradient-to-r from-brand-600 to-ocean-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Target className="h-4 w-4" />
            <span>Skill Module Quizzes</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMode('ai');
              resetRunner();
            }}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-shadow ${
              mode === 'ai'
                ? 'bg-brand-600 bg-gradient-to-r from-brand-600 to-ocean-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Sparkles className="h-4 w-4" />
            <span>Gemini AI Quiz Generator</span>
          </button>
        </div>

        <span className="text-xs font-semibold text-slate-500 hc-muted">
          Total Quizzes Completed: <strong className="text-brand-700">{state.practiceHistory.length}</strong>
        </span>
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Configuration Column */}
        <div className="lg:col-span-4 space-y-6">
          {mode === 'builtin' ? (
            <div className="hc-card rounded-2xl border border-slate-200 bg-white p-5 shadow-card space-y-3">
              <h3 className="font-display text-base font-bold">Choose a Skill Quiz</h3>
              <div className="space-y-2">
                {COURSES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setSelectedBuiltinId(c.id);
                      resetRunner();
                    }}
                    className={`w-full flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                      selectedBuiltinId === c.id
                        ? 'border-brand-600 bg-brand-50 text-brand-800'
                        : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-brand-300'
                    }`}
                  >
                    <span>{c.title}</span>
                    <span className="text-[11px] text-slate-500">{c.quiz.length} Qs</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleGenerateAiQuiz}
              className="hc-card rounded-2xl border border-slate-200 bg-white p-5 shadow-card space-y-4"
            >
              <h3 className="font-display text-base font-bold">Custom AI Quiz Builder</h3>
              <p className="hc-muted text-xs text-slate-500">
                Type any topic or pick one of our 8 core skills and Gemini generates fresh questions.
              </p>

              <div>
                <label htmlFor="quiz-topic" className="block text-xs font-semibold mb-1">
                  Topic
                </label>
                <input
                  id="quiz-topic"
                  type="text"
                  required
                  value={aiTopic}
                  onChange={(e) => setAiTopic(e.target.value)}
                  className="hc-input w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm"
                />
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {SKILL_CATEGORIES.slice(0, 4).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setAiTopic(cat)}
                      className="rounded-lg bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-600 hover:bg-brand-100 hover:text-brand-700"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="quiz-diff" className="block text-xs font-semibold mb-1">
                    Difficulty
                  </label>
                  <select
                    id="quiz-diff"
                    value={aiDifficulty}
                    onChange={(e) => setAiDifficulty(e.target.value)}
                    className="hc-input w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="quiz-count" className="block text-xs font-semibold mb-1">
                    Questions
                  </label>
                  <select
                    id="quiz-count"
                    value={aiCount}
                    onChange={(e) => setAiCount(Number(e.target.value))}
                    className="hc-input w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
                  >
                    <option value={3}>3 Questions</option>
                    <option value={5}>5 Questions</option>
                    <option value={8}>8 Questions</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={aiLoading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-ocean-600 py-3 text-xs font-bold text-white hover:opacity-95 disabled:opacity-60"
              >
                {aiLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                <span>{aiLoading ? 'Generating Quiz...' : 'Generate Quiz with Gemini'}</span>
              </button>
            </form>
          )}

          {/* Recent Practice Scores Chart */}
          <div className="hc-card rounded-2xl border border-slate-200 bg-white p-5 shadow-card space-y-3">
            <h4 className="font-display text-sm font-bold">Recent Accuracy Trend</h4>
            {chartData.length === 0 ? (
              <p className="hc-muted text-xs text-slate-500">
                Complete a quiz to visualize your accuracy trend here.
              </p>
            ) : (
              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="attempt" tick={{ fontSize: 11 }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                    <Tooltip
                      formatter={(val) => [`${val}%`, 'Score']}
                      labelFormatter={(_, payload) => payload?.[0]?.payload?.title || ''}
                    />
                    <Bar dataKey="score" fill="#7117f5" radius={[6, 6, 0, 0]} isAnimationActive={false} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>

        {/* Right Quiz Runner Column */}
        <div className="lg:col-span-8 space-y-4">
          {aiError && <AiStatusBanner error={aiError} />}

          {activeQuiz ? (
            <div className="hc-card rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-card space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <span className="rounded-full bg-brand-100 px-3 py-0.5 text-[11px] font-bold text-brand-700">
                    {activeQuiz.difficulty || 'Skill Check'}
                  </span>
                  <h3 className="font-display text-xl font-extrabold mt-1">{activeQuiz.title}</h3>
                </div>

                {submittedResult && (
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-2 text-right">
                      <p className="text-[11px] font-bold text-emerald-700">Final Score</p>
                      <p className="font-display text-xl font-extrabold text-emerald-800">
                        {submittedResult.score}/{submittedResult.total} ({submittedResult.percentage}%)
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={resetRunner}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold hover:bg-slate-50"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Retry
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-5">
                {activeQuiz.questions.map((q, idx) => {
                  const chosen = answers[q.id];
                  return (
                    <div
                      key={q.id}
                      className="hc-card rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="font-display text-sm font-bold">
                          {idx + 1}. {q.question}
                        </p>
                        <button
                          type="button"
                          onClick={() => speak(`${q.question}. Options: ${q.options.join(', ')}`, q.id)}
                          aria-label={`Read question ${idx + 1} aloud`}
                          className="shrink-0 rounded-lg p-1.5 text-brand-700 hover:bg-brand-100"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="grid gap-2 sm:grid-cols-2">
                        {q.options.map((opt, optIdx) => {
                          const isSelected = chosen === optIdx;
                          const isCorrect = q.correctIndex === optIdx;
                          let cls = 'border-slate-200 bg-white hover:border-brand-300';
                          if (submittedResult) {
                            if (isCorrect)
                              cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                            else if (isSelected && !isCorrect)
                              cls = 'border-rose-400 bg-rose-50 text-rose-900';
                          } else if (isSelected) {
                            cls = 'border-brand-600 bg-brand-50 text-brand-900 font-semibold';
                          }

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              disabled={Boolean(submittedResult)}
                              onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                              className={`rounded-xl border p-3 text-left text-xs transition ${cls}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {submittedResult && (
                        <div className="flex items-start gap-2 rounded-xl bg-white border border-slate-200 p-3 text-xs text-slate-700 hc-muted">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                          <span>
                            <strong>Explanation:</strong> {q.explanation}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {!submittedResult && (
                <button
                  type="button"
                  disabled={Object.keys(answers).length < activeQuiz.questions.length}
                  onClick={handleGradeQuiz}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-ocean-600 px-6 py-3 text-sm font-bold text-white disabled:opacity-50 hover:opacity-95 transition"
                >
                  <Trophy className="h-4 w-4" />
                  <span>Calculate My Score</span>
                </button>
              )}
            </div>
          ) : (
            <div className="hc-card flex min-h-[380px] flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white/80 p-8 text-center">
              <Sparkles className="h-10 w-10 text-brand-400 mb-3" />
              <h4 className="font-display text-lg font-bold">Ready for an AI-Generated Quiz?</h4>
              <p className="hc-muted mt-1 max-w-md text-xs text-slate-500">
                Enter any topic on the left and click "Generate Quiz with Gemini" to test your
                understanding with instant explanations.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
