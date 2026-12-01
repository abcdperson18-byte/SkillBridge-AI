import React, { createContext, useContext, useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { COURSES } from '../data/coursesData';
import { BADGE_DEFINITIONS, BUILTIN_PROJECTS } from '../data/projectsData';
import { checkBackendHealth } from '../services/api';
import {
  clearAllLocalState,
  isFirebaseConfigured,
  loadCloudState,
  loadLocalState,
  saveCloudState,
  saveLocalState,
} from '../services/storage';

const AppContext = createContext(null);

export const VALID_PAGES = [
  'home',
  'dashboard',
  'assistant',
  'courses',
  'practice',
  'projects',
  'career',
  'achievements',
  'profile',
];

function getInitialWeeklyActivity() {
  return [
    { day: 'Mon', minutes: 25, xp: 80 },
    { day: 'Tue', minutes: 35, xp: 120 },
    { day: 'Wed', minutes: 20, xp: 60 },
    { day: 'Thu', minutes: 45, xp: 160 },
    { day: 'Fri', minutes: 30, xp: 100 },
    { day: 'Sat', minutes: 50, xp: 180 },
    { day: 'Sun', minutes: 15, xp: 40 },
  ];
}

const DEFAULT_STATE = {
  profile: {
    name: 'Alex Rivera',
    email: 'alex.rivera@student.edu',
    education: 'Undergraduate Student',
    bio: 'Passionate about combining technology, clear communication, and real-world problem solving to become job-ready.',
    interests: ['Programming', 'Artificial Intelligence', 'Data Analysis'],
    currentSkills: ['Communication Skills', 'Programming'],
    experienceLevel: 'Beginner',
    careerGoal: 'Full-Stack & AI Product Developer',
    dailyGoalMinutes: 45,
  },
  completedLessons: [],
  completedCourses: [],
  exerciseSubmissions: {},
  completedProjectIds: [],
  customProjects: [],
  practiceHistory: [],
  savedStudyPlans: [],
  careerGuidance: null,
  xp: 120,
  todayMinutes: 20,
  streak: 3,
  lastActiveDate: new Date().toISOString().slice(0, 10),
  claimedChallenges: [],
  unlockedBadges: [],
  aiInteractionsCount: 0,
  weeklyActivity: getInitialWeeklyActivity(),
  accessibility: {
    textSize: 'normal',
    highContrast: false,
    beginnerGuides: true,
    ttsRate: 1,
  },
};

export function getLevelInfo(xp) {
  const levels = [
    { level: 1, title: 'Curious Explorer', minXp: 0 },
    { level: 2, title: 'Skill Builder', minXp: 250 },
    { level: 3, title: 'Project Maker', minXp: 600 },
    { level: 4, title: 'Industry Specialist', minXp: 1100 },
    { level: 5, title: 'Job-Ready Pro', minXp: 1800 },
  ];
  let current = levels[0];
  let next = levels[1];
  for (let i = 0; i < levels.length; i += 1) {
    if (xp >= levels[i].minXp) {
      current = levels[i];
      next = levels[i + 1] || null;
    }
  }
  const progressPct = next
    ? Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100))
    : 100;
  return { ...current, next, progressPct };
}

function getHashPage() {
  const hash = window.location.hash.replace('#', '').trim().toLowerCase();
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export function AppProvider({ children }) {
  const [state, setState] = useState(() => {
    const saved = loadLocalState();
    if (!saved) return DEFAULT_STATE;
    return {
      ...DEFAULT_STATE,
      ...saved,
      profile: { ...DEFAULT_STATE.profile, ...(saved.profile || {}) },
      accessibility: { ...DEFAULT_STATE.accessibility, ...(saved.accessibility || {}) },
    };
  });

  const [currentPage, setCurrentPage] = useState(getHashPage);
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [speakingId, setSpeakingId] = useState(null);
  const [backendStatus, setBackendStatus] = useState({ checked: false, ok: false, aiConfigured: false, model: '' });
  const [accessibilityDrawerOpen, setAccessibilityDrawerOpen] = useState(false);

  const pushToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Sync URL hash navigation
  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getHashPage());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((page, opts = {}) => {
    const target = VALID_PAGES.includes(page) ? page : 'home';
    setCurrentPage(target);
    if (opts.courseId !== undefined) {
      setSelectedCourseId(opts.courseId);
    }
    if (window.location.hash !== `#${target}`) {
      window.location.hash = target;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Apply accessibility attributes to <html>
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-text-size', state.accessibility.textSize || 'normal');
    root.setAttribute('data-contrast', state.accessibility.highContrast ? 'high' : 'normal');
  }, [state.accessibility.textSize, state.accessibility.highContrast]);

  // Persist to localStorage & optionally Firebase
  useEffect(() => {
    saveLocalState(state);
    if (isFirebaseConfigured) {
      saveCloudState(state);
    }
  }, [state]);

  // Load cloud state on mount if Firebase is configured
  useEffect(() => {
    if (!isFirebaseConfigured) return;
    loadCloudState().then((cloud) => {
      if (cloud && cloud.xp >= (loadLocalState()?.xp || 0)) {
        setState((prev) => ({ ...prev, ...cloud }));
      }
    });
  }, []);

  // Check backend health on mount
  const refreshBackendHealth = useCallback(async () => {
    const health = await checkBackendHealth();
    setBackendStatus({ checked: true, ...health });
    return health;
  }, []);

  useEffect(() => {
    refreshBackendHealth();
  }, [refreshBackendHealth]);

  const prevUnlockedRef = useRef(state.unlockedBadges);

  // Fire badge unlock toast strictly once per newly unlocked badge (StrictMode-safe)
  useEffect(() => {
    const prevSet = new Set(prevUnlockedRef.current);
    const addedIds = state.unlockedBadges.filter((id) => !prevSet.has(id));
    if (addedIds.length > 0) {
      addedIds.forEach((id) => {
        const badge = BADGE_DEFINITIONS.find((b) => b.id === id);
        if (badge) {
          pushToast(`Badge Unlocked: ${badge.title} (+${badge.xpBonus} XP)!`, 'badge');
        }
      });
    }
    prevUnlockedRef.current = state.unlockedBadges;
  }, [state.unlockedBadges, pushToast]);

  // Helper to evaluate and award any newly unlocked badges
  const applyStateUpdate = useCallback(
    (updater, toastMessage = null) => {
      setState((prev) => {
        const draft = updater(prev);
        const today = new Date().toISOString().slice(0, 10);
        let streak = draft.streak;
        if (draft.lastActiveDate !== today) {
          streak = prev.streak + 1;
        }

        const newlyUnlocked = BADGE_DEFINITIONS.filter(
          (b) => !draft.unlockedBadges.includes(b.id) && b.check(draft)
        );

        let bonusXp = 0;
        const unlockedBadges = [...draft.unlockedBadges];
        newlyUnlocked.forEach((b) => {
          unlockedBadges.push(b.id);
          bonusXp += b.xpBonus;
        });

        return {
          ...draft,
          lastActiveDate: today,
          streak,
          xp: draft.xp + bonusXp,
          unlockedBadges,
        };
      });

      if (toastMessage) {
        pushToast(toastMessage, 'success');
      }
    },
    [pushToast]
  );

  // Actions
  const updateProfile = useCallback(
    (updates) => {
      applyStateUpdate(
        (prev) => ({
          ...prev,
          profile: { ...prev.profile, ...updates },
        }),
        'Profile & learning preferences saved!'
      );
    },
    [applyStateUpdate]
  );

  const toggleLessonComplete = useCallback(
    (courseId, lessonId) => {
      applyStateUpdate((prev) => {
        const exists = prev.completedLessons.includes(lessonId);
        const completedLessons = exists
          ? prev.completedLessons.filter((id) => id !== lessonId)
          : [...prev.completedLessons, lessonId];

        const course = COURSES.find((c) => c.id === courseId);
        const allLessonsDone = course
          ? course.lessons.every((l) => completedLessons.includes(l.id))
          : false;
        const passedQuiz = prev.practiceHistory.some(
          (h) => h.courseId === courseId && h.percentage >= 60
        );

        let completedCourses = [...prev.completedCourses];
        let bonusCourseXp = 0;
        if (allLessonsDone && passedQuiz && !completedCourses.includes(courseId)) {
          completedCourses.push(courseId);
          bonusCourseXp = 100;
        }

        const xpDelta = exists ? -30 : 30 + bonusCourseXp;
        const minDelta = exists ? 0 : 15;
        const weekly = [...prev.weeklyActivity];
        const lastIdx = weekly.length - 1;
        weekly[lastIdx] = {
          ...weekly[lastIdx],
          minutes: weekly[lastIdx].minutes + minDelta,
          xp: Math.max(0, weekly[lastIdx].xp + xpDelta),
        };

        return {
          ...prev,
          completedLessons,
          completedCourses,
          xp: Math.max(0, prev.xp + xpDelta),
          todayMinutes: prev.todayMinutes + minDelta,
          weeklyActivity: weekly,
        };
      });
    },
    [applyStateUpdate]
  );

  const saveExerciseSubmission = useCallback(
    (courseId, text, aiFeedback = null) => {
      applyStateUpdate(
        (prev) => ({
          ...prev,
          exerciseSubmissions: {
            ...prev.exerciseSubmissions,
            [courseId]: { text, aiFeedback, updatedAt: new Date().toISOString() },
          },
          xp: prev.xp + (prev.exerciseSubmissions[courseId] ? 10 : 40),
          todayMinutes: prev.todayMinutes + 10,
        }),
        'Practical exercise saved (+XP)!'
      );
    },
    [applyStateUpdate]
  );

  const recordQuizAttempt = useCallback(
    ({ title, topic, courseId = null, score, total, percentage }) => {
      applyStateUpdate((prev) => {
        const xpEarned = Math.max(15, Math.round(percentage * 0.6));
        let completedCourses = [...prev.completedCourses];
        let bonusCourseXp = 0;

        if (courseId && percentage >= 60) {
          const course = COURSES.find((c) => c.id === courseId);
          const allLessonsDone = course
            ? course.lessons.every((l) => prev.completedLessons.includes(l.id))
            : false;
          if (allLessonsDone && !completedCourses.includes(courseId)) {
            completedCourses.push(courseId);
            bonusCourseXp = 100;
          }
        }

        const attempt = {
          id: `quiz-${Date.now()}`,
          title,
          topic,
          courseId,
          score,
          total,
          percentage,
          date: new Date().toISOString(),
        };

        const weekly = [...prev.weeklyActivity];
        const lastIdx = weekly.length - 1;
        weekly[lastIdx] = {
          ...weekly[lastIdx],
          minutes: weekly[lastIdx].minutes + 10,
          xp: weekly[lastIdx].xp + xpEarned + bonusCourseXp,
        };

        return {
          ...prev,
          completedCourses,
          practiceHistory: [attempt, ...prev.practiceHistory].slice(0, 30),
          xp: prev.xp + xpEarned + bonusCourseXp,
          todayMinutes: prev.todayMinutes + 10,
          weeklyActivity: weekly,
        };
      }, `Quiz recorded! You scored ${percentage}%`);
    },
    [applyStateUpdate]
  );

  const toggleProjectComplete = useCallback(
    (projectId) => {
      applyStateUpdate((prev) => {
        const exists = prev.completedProjectIds.includes(projectId);
        const completedProjectIds = exists
          ? prev.completedProjectIds.filter((id) => id !== projectId)
          : [...prev.completedProjectIds, projectId];

        const xpDelta = exists ? -100 : 100;
        const weekly = [...prev.weeklyActivity];
        const lastIdx = weekly.length - 1;
        weekly[lastIdx] = {
          ...weekly[lastIdx],
          minutes: weekly[lastIdx].minutes + (exists ? 0 : 25),
          xp: Math.max(0, weekly[lastIdx].xp + xpDelta),
        };

        return {
          ...prev,
          completedProjectIds,
          xp: Math.max(0, prev.xp + xpDelta),
          todayMinutes: prev.todayMinutes + (exists ? 0 : 25),
          weeklyActivity: weekly,
        };
      });
    },
    [applyStateUpdate]
  );

  const addCustomProject = useCallback(
    (project) => {
      const id = `custom-proj-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      applyStateUpdate(
        (prev) => ({
          ...prev,
          customProjects: [{ ...project, id, isAiGenerated: true }, ...prev.customProjects],
        }),
        `Added "${project.title}" to your Project Lab!`
      );
    },
    [applyStateUpdate]
  );

  const recordAiInteraction = useCallback(() => {
    applyStateUpdate((prev) => ({
      ...prev,
      aiInteractionsCount: (prev.aiInteractionsCount || 0) + 1,
      xp: prev.xp + 10,
    }));
  }, [applyStateUpdate]);

  const saveStudyPlan = useCallback(
    (plan) => {
      applyStateUpdate(
        (prev) => ({
          ...prev,
          savedStudyPlans: [
            { ...plan, id: `plan-${Date.now()}`, createdAt: new Date().toISOString() },
            ...prev.savedStudyPlans,
          ].slice(0, 8),
        }),
        'Study plan saved to your Dashboard!'
      );
    },
    [applyStateUpdate]
  );

  const saveCareerGuidance = useCallback(
    (guidance) => {
      applyStateUpdate(
        (prev) => ({
          ...prev,
          careerGuidance: { ...guidance, generatedAt: new Date().toISOString() },
        }),
        'Personalized AI Career Roadmap generated!'
      );
    },
    [applyStateUpdate]
  );

  const claimChallenge = useCallback(
    (challenge) => {
      applyStateUpdate((prev) => {
        if (prev.claimedChallenges.includes(challenge.id)) return prev;
        return {
          ...prev,
          claimedChallenges: [...prev.claimedChallenges, challenge.id],
          xp: prev.xp + challenge.xpReward,
        };
      }, `Claimed +${challenge.xpReward} XP for "${challenge.title}"!`);
    },
    [applyStateUpdate]
  );

  const updateAccessibility = useCallback((updates) => {
    setState((prev) => ({
      ...prev,
      accessibility: { ...prev.accessibility, ...updates },
    }));
  }, []);

  const resetProgress = useCallback(() => {
    clearAllLocalState();
    setState(DEFAULT_STATE);
    pushToast('All learning progress reset to starter defaults.', 'info');
  }, [pushToast]);

  // Browser Web Speech Text-to-Speech
  const stopSpeaking = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  }, []);

  const speak = useCallback(
    (text, id = 'global') => {
      if (!('speechSynthesis' in window)) {
        pushToast('Text-to-Speech is not supported in this browser.', 'error');
        return;
      }
      if (speakingId === id) {
        stopSpeaking();
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(String(text || ''));
      utterance.rate = state.accessibility.ttsRate || 1;
      utterance.onend = () => setSpeakingId(null);
      utterance.onerror = () => setSpeakingId(null);
      setSpeakingId(id);
      window.speechSynthesis.speak(utterance);
    },
    [speakingId, state.accessibility.ttsRate, stopSpeaking, pushToast]
  );

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Keyboard shortcut Alt+A for Accessibility Drawer
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.altKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setAccessibilityDrawerOpen((o) => !o);
      }
      if (e.key === 'Escape') {
        setAccessibilityDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const derivedMetrics = useMemo(() => {
    const totalLessons = COURSES.reduce((sum, c) => sum + c.lessons.length, 0);
    const completedLessonsCount = state.completedLessons.length;
    const skillDevPct = totalLessons
      ? Math.min(
          100,
          Math.round(
            ((completedLessonsCount + state.completedProjectIds.length * 2) /
              (totalLessons + BUILTIN_PROJECTS.length)) *
              100
          )
        )
      : 0;

    const ongoingCourses = COURSES.filter((c) => {
      const doneCount = c.lessons.filter((l) => state.completedLessons.includes(l.id)).length;
      return doneCount > 0 && !state.completedCourses.includes(c.id);
    });

    const recommendedCourses = COURSES.filter(
      (c) =>
        state.profile.interests.includes(c.category) && !state.completedCourses.includes(c.id)
    );

    const levelInfo = getLevelInfo(state.xp);

    return {
      totalLessons,
      completedLessonsCount,
      skillDevPct,
      ongoingCourses,
      recommendedCourses: recommendedCourses.length ? recommendedCourses : COURSES.slice(0, 3),
      levelInfo,
      allProjects: [...state.customProjects, ...BUILTIN_PROJECTS],
    };
  }, [state]);

  const value = {
    state,
    currentPage,
    navigate,
    selectedCourseId,
    setSelectedCourseId,
    toasts,
    pushToast,
    dismissToast,
    backendStatus,
    refreshBackendHealth,
    isFirebaseConfigured,
    accessibilityDrawerOpen,
    setAccessibilityDrawerOpen,
    speakingId,
    speak,
    stopSpeaking,
    updateProfile,
    toggleLessonComplete,
    saveExerciseSubmission,
    recordQuizAttempt,
    toggleProjectComplete,
    addCustomProject,
    recordAiInteraction,
    saveStudyPlan,
    saveCareerGuidance,
    claimChallenge,
    updateAccessibility,
    resetProgress,
    derivedMetrics,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
