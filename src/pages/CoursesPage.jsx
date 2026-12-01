import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  HelpCircle,
  Loader2,
  Search,
  Sparkles,
  Volume2,
  Wand2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COURSES } from '../data/coursesData';
import { generateAiSolution, getAiFeedback } from '../services/api';
import SkillIcon from '../components/SkillIcon';
import AiStatusBanner from '../components/AiStatusBanner';

export default function CoursesPage() {
  const {
    state,
    selectedCourseId,
    setSelectedCourseId,
    toggleLessonComplete,
    saveExerciseSubmission,
    recordQuizAttempt,
    recordAiInteraction,
    speak,
    speakingId,
    pushToast,
  } = useApp();

  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  // Active course workspace state
  const [courseTab, setCourseTab] = useState('lessons');
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [exerciseText, setExerciseText] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState(null);
  const [aiFeedback, setAiFeedback] = useState(null);
  const [solutionLoading, setSolutionLoading] = useState(false);
  const [aiSolution, setAiSolution] = useState(null);

  // Course Quiz state
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const activeCourse = useMemo(
    () => COURSES.find((c) => c.id === selectedCourseId) || null,
    [selectedCourseId]
  );

  useEffect(() => {
    if (activeCourse) {
      setCourseTab('lessons');
      setActiveLessonIndex(0);
      const savedEx = state.exerciseSubmissions[activeCourse.id];
      setExerciseText(savedEx?.text || '');
      setAiFeedback(savedEx?.aiFeedback || null);
      setAiSolution(null);
      setAiError(null);
      setQuizAnswers({});
      setQuizSubmitted(false);
    }
  }, [activeCourse?.id]);

  const filteredCourses = useMemo(() => {
    return COURSES.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.tagline.toLowerCase().includes(search.toLowerCase()) ||
        course.careerRoles.some((r) => r.toLowerCase().includes(search.toLowerCase()));

      const matchesLevel = levelFilter === 'All' || course.level === levelFilter;

      const doneLessons = course.lessons.filter((l) =>
        state.completedLessons.includes(l.id)
      ).length;
      const isCompleted = state.completedCourses.includes(course.id);
      const isInProgress = doneLessons > 0 && !isCompleted;

      const matchesStatus =
        statusFilter === 'All' ||
        (statusFilter === 'Completed' && isCompleted) ||
        (statusFilter === 'In Progress' && isInProgress) ||
        (statusFilter === 'Not Started' && doneLessons === 0);

      return matchesSearch && matchesLevel && matchesStatus;
    });
  }, [search, levelFilter, statusFilter, state.completedLessons, state.completedCourses]);

  if (activeCourse) {
    const completedLessonsInCourse = activeCourse.lessons.filter((l) =>
      state.completedLessons.includes(l.id)
    ).length;
    const passedCourseQuiz = state.practiceHistory.some(
      (h) => h.courseId === activeCourse.id && h.percentage >= 60
    );
    const totalSteps = activeCourse.lessons.length + 1;
    const completedSteps = completedLessonsInCourse + (passedCourseQuiz ? 1 : 0);
    const progressPct = Math.round((completedSteps / totalSteps) * 100);
    const isCourseCompleted = state.completedCourses.includes(activeCourse.id);
    const currentLesson = activeCourse.lessons[activeLessonIndex] || activeCourse.lessons[0];
    const lessonDone = state.completedLessons.includes(currentLesson.id);

    const handleRequestAiExerciseReview = async () => {
      if (!exerciseText.trim()) {
        pushToast('Please write your practical exercise answer first.', 'error');
        return;
      }
      setAiLoading(true);
      setAiError(null);
      try {
        const res = await getAiFeedback({
          skill: activeCourse.title,
          promptTask: activeCourse.practicalExercise.prompt,
          studentResponse: exerciseText,
        });
        setAiFeedback(res.feedback);
        saveExerciseSubmission(activeCourse.id, exerciseText, res.feedback);
        recordAiInteraction();
      } catch (err) {
        setAiError(err);
      } finally {
        setAiLoading(false);
      }
    };

    const handleGenerateAiSolution = async () => {
      setSolutionLoading(true);
      setAiError(null);
      try {
        const res = await generateAiSolution({
          title: activeCourse.practicalExercise.title,
          skill: activeCourse.title,
          difficulty: activeCourse.level,
          promptText: activeCourse.practicalExercise.prompt,
          userAttempt: exerciseText,
        });
        setAiSolution(res.solution);
        recordAiInteraction();
      } catch (err) {
        setAiError(err);
      } finally {
        setSolutionLoading(false);
      }
    };

    const handleSubmitQuiz = () => {
      const total = activeCourse.quiz.length;
      let score = 0;
      activeCourse.quiz.forEach((q) => {
        if (quizAnswers[q.id] === q.correctIndex) score += 1;
      });
      const percentage = Math.round((score / total) * 100);
      setQuizSubmitted(true);
      recordQuizAttempt({
        title: `${activeCourse.title} Assessment`,
        topic: activeCourse.title,
        courseId: activeCourse.id,
        score,
        total,
        percentage,
      });
    };

    return (
      <div className="space-y-6 animate-fade-in">
        <button
          type="button"
          onClick={() => setSelectedCourseId(null)}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-brand-300 hover:text-brand-700 hc-card"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to All 8 Courses</span>
        </button>

        {/* Course Header & Progress Tracker */}
        <section className="hc-card rounded-3xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${activeCourse.accent} text-white shadow-sm`}
              >
                <SkillIcon name={activeCourse.iconName} className="h-7 w-7" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${activeCourse.badgeColor}`}>
                    {activeCourse.level}
                  </span>
                  <span className="text-xs font-medium text-slate-500 hc-muted">
                    {activeCourse.duration} · {activeCourse.lessons.length} Lessons + Exercise + Quiz
                  </span>
                  {isCourseCompleted && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Course Completed
                    </span>
                  )}
                </div>
                <h2 className="font-display text-2xl font-extrabold mt-1">{activeCourse.title}</h2>
                <p className="hc-muted text-sm text-slate-600 mt-1">{activeCourse.description}</p>
              </div>
            </div>

            <div className="min-w-[220px] space-y-1.5 rounded-2xl bg-slate-50 p-4 border border-slate-200 hc-card">
              <div className="flex justify-between text-xs font-bold">
                <span>Course Progress</span>
                <span className="text-brand-700">{progressPct}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-600 to-ocean-600 transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <p className="hc-muted text-[11px] text-slate-500">
                Complete all lessons &amp; score 60%+ on quiz to finish course.
              </p>
            </div>
          </div>

          {/* Course Tabs */}
          <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-4">
            {[
              { id: 'lessons', label: `Lessons (${completedLessonsInCourse}/${activeCourse.lessons.length})`, icon: BookOpen },
              { id: 'exercise', label: 'Practical Exercise', icon: ClipboardCheck },
              { id: 'quiz', label: `Course Quiz ${passedCourseQuiz ? '✓' : ''}`, icon: HelpCircle },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCourseTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-shadow ${
                    courseTab === tab.id
                      ? 'bg-brand-600 bg-gradient-to-r from-brand-600 to-ocean-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* TAB: LESSONS */}
        {courseTab === 'lessons' && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-2">
              {activeCourse.lessons.map((lesson, idx) => {
                const done = state.completedLessons.includes(lesson.id);
                const selected = idx === activeLessonIndex;
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => setActiveLessonIndex(idx)}
                    className={`hc-card w-full flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                      selected
                        ? 'border-brand-500 bg-brand-50/70 shadow-sm'
                        : 'border-slate-200 bg-white hover:border-brand-200'
                    }`}
                  >
                    <div
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        done ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {done ? '✓' : idx + 1}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{lesson.title}</p>
                      <p className="hc-muted text-xs text-slate-500 mt-0.5">{lesson.duration}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 hc-card rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-card space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-bold text-brand-700">
                    Lesson {activeLessonIndex + 1} of {activeCourse.lessons.length}
                  </span>
                  <h3 className="font-display text-xl font-extrabold mt-1">
                    {currentLesson.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    speak(
                      `${currentLesson.title}. ${currentLesson.content}. Key takeaways: ${currentLesson.takeaways.join('. ')}`,
                      currentLesson.id
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-brand-700 hover:bg-brand-50"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>{speakingId === currentLesson.id ? 'Stop Reading' : 'Read Lesson'}</span>
                </button>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-slate-700 hc-muted">
                {currentLesson.content}
              </p>

              <div className="rounded-2xl bg-brand-50/70 border border-brand-100 p-4 space-y-2 hc-card">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-800">
                  Key Takeaways
                </p>
                <ul className="space-y-1.5 text-sm text-slate-800 hc-muted">
                  {currentLesson.takeaways.map((t, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-brand-600" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-ocean-50/70 border border-ocean-100 p-4 hc-card">
                <p className="text-xs font-bold uppercase tracking-wider text-ocean-800 mb-1">
                  Real-World Example
                </p>
                <p className="text-sm text-slate-800 hc-muted">{currentLesson.example}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    toggleLessonComplete(activeCourse.id, currentLesson.id);
                    if (!lessonDone) pushToast('Lesson completed (+30 XP)!');
                  }}
                  className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition ${
                    lessonDone
                      ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                      : 'bg-gradient-to-r from-brand-600 to-ocean-600 text-white hover:opacity-95'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{lessonDone ? 'Completed ✓ (Undo)' : 'Mark Lesson Complete (+30 XP)'}</span>
                </button>

                {activeLessonIndex < activeCourse.lessons.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setActiveLessonIndex((i) => i + 1)}
                    className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                  >
                    Next Lesson →
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setCourseTab('exercise')}
                    className="rounded-xl border border-brand-300 bg-brand-50 px-4 py-2.5 text-xs font-bold text-brand-700 hover:bg-brand-100"
                  >
                    Continue to Practical Exercise →
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB: PRACTICAL EXERCISE */}
        {courseTab === 'exercise' && (
          <div className="hc-card rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-card space-y-5">
            <div>
              <span className="rounded-full bg-ocean-100 px-3 py-1 text-xs font-bold text-ocean-700">
                Hands-On Practice
              </span>
              <h3 className="font-display text-xl font-extrabold mt-2">
                {activeCourse.practicalExercise.title}
              </h3>
              <p className="hc-muted mt-1 text-sm text-slate-600">
                {activeCourse.practicalExercise.prompt}
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-1.5 hc-card">
              <p className="text-xs font-bold text-slate-700">Success Checklist:</p>
              {activeCourse.practicalExercise.checklist.map((item, idx) => (
                <p key={idx} className="text-xs text-slate-600 hc-muted flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span>{item}</span>
                </p>
              ))}
            </div>

            <div>
              <label htmlFor="course-exercise-input" className="block text-xs font-bold mb-1.5">
                Your Solution / Draft
              </label>
              <textarea
                id="course-exercise-input"
                rows={6}
                value={exerciseText}
                onChange={(e) => setExerciseText(e.target.value)}
                placeholder="Write your practical solution here..."
                className="hc-input w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  if (!exerciseText.trim()) {
                    pushToast('Please write something before saving.', 'error');
                    return;
                  }
                  saveExerciseSubmission(activeCourse.id, exerciseText, aiFeedback);
                }}
                className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-50"
              >
                Save Draft (+XP)
              </button>

              <button
                type="button"
                onClick={handleRequestAiExerciseReview}
                disabled={aiLoading || solutionLoading}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-ocean-600 px-5 py-2.5 text-xs font-bold text-white hover:opacity-95 disabled:opacity-60"
              >
                {aiLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
                <span>{aiLoading ? 'Reviewing with Gemini...' : 'Save & Get Gemini AI Feedback'}</span>
              </button>

              <button
                type="button"
                onClick={handleGenerateAiSolution}
                disabled={solutionLoading || aiLoading}
                className="inline-flex items-center gap-2 rounded-xl border border-brand-300 bg-brand-50 px-5 py-2.5 text-xs font-bold text-brand-800 hover:bg-brand-100 disabled:opacity-60"
              >
                {solutionLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                <span>{solutionLoading ? 'Generating Solution...' : 'Generate AI Solution'}</span>
              </button>
            </div>

            {aiError && <AiStatusBanner error={aiError} />}

            {aiSolution && (
              <div className="rounded-2xl border border-ocean-200 bg-ocean-50/60 p-5 space-y-3 hc-card">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-bold text-base text-ocean-900">
                    AI Model Solution: {aiSolution.title}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      speak(
                        `${aiSolution.approachSummary}. Steps: ${(aiSolution.steps || []).join('. ')}. Example: ${aiSolution.exampleSolution}`,
                        `sol-${activeCourse.id}`
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-ocean-700 border border-ocean-200"
                  >
                    <Volume2 className="h-3.5 w-3.5" /> Read
                  </button>
                </div>
                <p className="text-xs text-slate-700 hc-muted">{aiSolution.approachSummary}</p>
                <ol className="list-decimal list-inside space-y-1 text-xs text-slate-800 hc-muted">
                  {(aiSolution.steps || []).map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
                <div className="rounded-xl bg-white border border-ocean-100 p-3.5 text-xs text-slate-800 whitespace-pre-wrap font-mono">
                  {aiSolution.exampleSolution}
                </div>
              </div>
            )}

            {aiFeedback && (
              <div className="rounded-2xl border border-brand-200 bg-brand-50/60 p-5 space-y-3 hc-card">
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-base">
                    AI Coach Review: {aiFeedback.scoreLabel}
                  </span>
                  <span className="rounded-full bg-brand-600 px-3 py-1 text-xs font-bold text-white">
                    {aiFeedback.score}/100
                  </span>
                </div>
                <p className="text-xs text-slate-700 hc-muted">
                  <strong>Strengths:</strong>{' '}
                  {(aiFeedback.strengths || []).map((s) => String(s).replace(/^[•\-*·]\s*/, '')).join(' · ')}
                </p>
                <p className="text-xs text-slate-700 hc-muted">
                  <strong>Improvements:</strong>{' '}
                  {(aiFeedback.improvements || []).map((s) => String(s).replace(/^[•\-*·]\s*/, '')).join(' · ')}
                </p>
                <p className="text-xs font-semibold text-ocean-700">
                  Next Step: {aiFeedback.nextStep}
                </p>
              </div>
            )}
          </div>
        )}

        {/* TAB: COURSE QUIZ */}
        {courseTab === 'quiz' && (
          <div className="hc-card rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-card space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-xl font-extrabold">
                  {activeCourse.title} Mastery Quiz
                </h3>
                <p className="hc-muted text-xs text-slate-500">
                  Score 60% or higher to pass the assessment and earn bonus XP.
                </p>
              </div>
              {quizSubmitted && (
                <button
                  type="button"
                  onClick={() => {
                    setQuizAnswers({});
                    setQuizSubmitted(false);
                  }}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold hover:bg-slate-50"
                >
                  Retake Quiz
                </button>
              )}
            </div>

            <div className="space-y-5">
              {activeCourse.quiz.map((q, qIdx) => {
                const chosen = quizAnswers[q.id];
                return (
                  <div
                    key={q.id}
                    className="hc-card rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-3"
                  >
                    <p className="font-display text-sm font-bold">
                      {qIdx + 1}. {q.question}
                    </p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = chosen === optIdx;
                        const isCorrect = q.correctIndex === optIdx;
                        let cls = 'border-slate-200 bg-white hover:border-brand-300';
                        if (quizSubmitted) {
                          if (isCorrect) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                          else if (isSelected && !isCorrect)
                            cls = 'border-rose-400 bg-rose-50 text-rose-900';
                        } else if (isSelected) {
                          cls = 'border-brand-600 bg-brand-50 text-brand-900 font-semibold';
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={quizSubmitted}
                            onClick={() =>
                              setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                            }
                            className={`rounded-xl border p-3 text-left text-xs transition ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {quizSubmitted && (
                      <p className="text-xs text-slate-600 hc-muted bg-white rounded-xl p-3 border border-slate-200">
                        <strong>Explanation:</strong> {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {!quizSubmitted && (
              <button
                type="button"
                disabled={Object.keys(quizAnswers).length < activeCourse.quiz.length}
                onClick={handleSubmitQuiz}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-ocean-600 px-6 py-3 text-sm font-bold text-white disabled:opacity-50 hover:opacity-95 transition"
              >
                <Sparkles className="h-4 w-4" />
                <span>Submit Quiz &amp; Calculate Score</span>
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Search and Filters */}
      <section className="hc-card rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-card">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search skills, roles (e.g., Data Analyst, AI, Marketing)..."
              aria-label="Search courses"
              className="hc-input w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm"
            />
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by difficulty level"
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="hc-input w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm"
            >
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by completion status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="hc-input w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm"
            >
              <option value="All">All Statuses</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Not Started">Not Started</option>
            </select>
          </div>
        </div>
      </section>

      {/* Course Cards Grid */}
      {filteredCourses.length === 0 ? (
        <div className="hc-card rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="font-display text-base font-bold">No matching courses found</p>
          <p className="hc-muted text-xs text-slate-500 mt-1">
            Try clearing your search or status filter.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredCourses.map((course) => {
            const doneLessons = course.lessons.filter((l) =>
              state.completedLessons.includes(l.id)
            ).length;
            const pct = Math.round((doneLessons / course.lessons.length) * 100);
            const isCompleted = state.completedCourses.includes(course.id);

            return (
              <div
                key={course.id}
                className="hc-card flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-card hover:border-brand-300 hover:shadow-soft transition-all space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${course.accent} text-white shadow-sm`}
                    >
                      <SkillIcon name={course.iconName} className="h-6 w-6" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${course.badgeColor}`}>
                        {course.level}
                      </span>
                      {isCompleted && (
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                          Done ✓
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-extrabold">{course.title}</h3>
                    <p className="hc-muted mt-1 text-xs text-slate-600 leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {course.careerRoles.slice(0, 2).map((role) => (
                      <span
                        key={role}
                        className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-100">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-semibold text-slate-600 hc-muted">
                      <span>
                        {doneLessons} / {course.lessons.length} lessons · {course.duration}
                      </span>
                      <span>{pct}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-brand-600 to-ocean-600 transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedCourseId(course.id)}
                    className="w-full rounded-xl bg-gradient-to-r from-brand-600 to-ocean-600 py-2.5 text-xs font-bold text-white hover:opacity-95 transition"
                  >
                    {isCompleted ? 'Review Course' : doneLessons > 0 ? 'Continue Learning' : 'Open Course'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
