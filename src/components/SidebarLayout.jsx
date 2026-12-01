import React, { useState } from 'react';
import {
  Accessibility,
  Award,
  BookOpen,
  Bot,
  Compass,
  Flame,
  FolderGit2,
  Home,
  Info,
  LayoutDashboard,
  Menu,
  Sparkles,
  Target,
  User,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import AccessibilityDrawer from './AccessibilityDrawer';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home, guide: 'Explore how SkillBridge AI transforms theory into practical job skills.' },
  { id: 'dashboard', label: 'Student Dashboard', icon: LayoutDashboard, guide: 'Track your daily goal, completed courses, skill growth, and recommended modules.' },
  { id: 'assistant', label: 'AI Learning Assistant', icon: Bot, guide: 'Ask Gemini AI any question, simplify tough topics, or generate a custom study plan.' },
  { id: 'courses', label: 'Courses', icon: BookOpen, guide: 'Pick any of the 8 career skill courses, complete lessons, practice exercises, and take quizzes.' },
  { id: 'practice', label: 'Practice Zone', icon: Target, guide: 'Test yourself with built-in quizzes or generate custom AI quizzes on any topic.' },
  { id: 'projects', label: 'Project Lab', icon: FolderGit2, guide: 'Build portfolio-ready projects (Beginner to Advanced) or generate fresh ideas with Gemini AI.' },
  { id: 'career', label: 'Career Guidance', icon: Compass, guide: 'Analyze your skill gaps and generate a personalized career roadmap with AI.' },
  { id: 'achievements', label: 'Achievements', icon: Award, guide: 'View your XP rank, daily challenges, unlocked badges, and peer leaderboard.' },
  { id: 'profile', label: 'Profile', icon: User, guide: 'Customize your learning interests, career goals, and export/reset your progress.' },
];

export default function SidebarLayout({ children }) {
  const {
    state,
    currentPage,
    navigate,
    backendStatus,
    setAccessibilityDrawerOpen,
    speakingId,
    stopSpeaking,
    toasts,
    dismissToast,
    derivedMetrics,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeNav = NAV_ITEMS.find((n) => n.id === currentPage) || NAV_ITEMS[0];
  const { levelInfo } = derivedMetrics;

  const handleNavClick = (id) => {
    navigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50">
      {/* Keyboard Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Desktop Sidebar */}
      <aside
        aria-label="Primary Navigation"
        className="hc-surface hidden lg:flex lg:w-72 lg:flex-col lg:fixed lg:inset-y-0 border-r border-slate-200/80 bg-white/95 backdrop-blur-md z-30"
      >
        <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-100">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left group"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-ocean-600 text-white shadow-glow">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <span className="font-display text-lg font-extrabold tracking-tight bg-gradient-to-r from-brand-700 to-ocean-600 bg-clip-text text-transparent">
                SkillBridge AI
              </span>
              <p className="hc-muted text-[11px] font-medium text-slate-500">
                Learn, Practice & Get Job-Ready
              </p>
            </div>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                  active
                    ? 'hc-nav-active bg-gradient-to-r from-brand-600 to-ocean-600 text-white shadow-soft'
                    : 'text-slate-600 hover:bg-brand-50/70 hover:text-brand-700'
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Student Progress Mini Card in Sidebar */}
        <div className="p-4 border-t border-slate-100">
          <div className="hc-card rounded-2xl bg-gradient-to-br from-brand-50 via-white to-ocean-50 border border-brand-100 p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-brand-700">
                Level {levelInfo.level} · {levelInfo.title}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-700">
                <Flame className="h-3 w-3" /> {state.streak}d
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-brand-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand-600 to-ocean-600 transition-all duration-500"
                style={{ width: `${levelInfo.progressPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-600 hc-muted">
              <span>{state.xp} XP earned</span>
              <button
                type="button"
                onClick={() => handleNavClick('achievements')}
                className="font-semibold text-brand-700 hover:underline"
              >
                View Badges
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden bg-slate-900/50 backdrop-blur-sm">
          <div className="hc-surface flex w-72 flex-col bg-white h-full shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-ocean-600 text-white">
                  <Sparkles className="h-4 w-4" />
                </div>
                <span className="font-display font-bold text-base">SkillBridge AI</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-3 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                      active
                        ? 'hc-nav-active bg-gradient-to-r from-brand-600 to-ocean-600 text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
          <div className="flex-1" onClick={() => setMobileMenuOpen(false)} aria-hidden="true" />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-h-screen">
        {/* Top Header */}
        <header className="hc-surface sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div>
                <h1 className="font-display text-base sm:text-lg font-bold tracking-tight">
                  {activeNav.label}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              {/* Gemini Connection Indicator */}
              <button
                type="button"
                onClick={() => handleNavClick('assistant')}
                title={
                  backendStatus.aiConfigured
                    ? `Gemini AI Ready (${backendStatus.model})`
                    : 'Gemini API setup required on backend'
                }
                className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold border transition ${
                  backendStatus.aiConfigured
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                    : 'border-amber-200 bg-amber-50 text-amber-700'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    backendStatus.aiConfigured ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
                  }`}
                />
                {backendStatus.aiConfigured ? 'Gemini AI Ready' : 'AI Key Setup'}
              </button>

              {/* XP Pill */}
              <button
                type="button"
                onClick={() => handleNavClick('achievements')}
                className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 border border-brand-200 px-3 py-1.5 text-xs font-bold text-brand-700 hover:bg-brand-100 transition"
              >
                <Zap className="h-3.5 w-3.5 text-brand-600" />
                <span>{state.xp} XP</span>
              </button>

              {/* TTS Stop Indicator */}
              {speakingId && (
                <button
                  type="button"
                  onClick={stopSpeaking}
                  className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-200"
                  aria-label="Stop text to speech"
                >
                  <VolumeX className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Stop Audio</span>
                </button>
              )}

              {/* Accessibility Button */}
              <button
                type="button"
                onClick={() => setAccessibilityDrawerOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-brand-300 hover:text-brand-700 transition hc-card"
                aria-label="Open Accessibility Settings"
              >
                <Accessibility className="h-4 w-4 text-brand-600" />
                <span className="hidden md:inline">Accessibility</span>
              </button>
            </div>
          </div>
        </header>

        {/* Beginner Friendly Guide Strip */}
        {state.accessibility.beginnerGuides && currentPage !== 'home' && (
          <div className="mx-auto w-full max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
            <div className="hc-card flex items-center justify-between gap-3 rounded-2xl border border-ocean-200 bg-ocean-50/80 px-4 py-2.5 text-xs text-ocean-900">
              <div className="flex items-center gap-2">
                <Info className="h-4 w-4 shrink-0 text-ocean-600" />
                <span>
                  <strong className="font-semibold">Quick Guide:</strong> {activeNav.guide}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Main View */}
        <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>

        {/* Footer */}
        <footer className="hc-surface border-t border-slate-200/80 bg-white/70 px-6 py-4 text-center text-xs text-slate-500 hc-muted">
          SkillBridge AI – Learn, Practice &amp; Get Job-Ready · Powered by Google Gemini API
        </footer>
      </div>

      {/* Accessibility Slide-over */}
      <AccessibilityDrawer />

      {/* Toast Stack */}
      <div
        aria-live="polite"
        className="fixed top-16 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm font-medium shadow-lg border animate-slide-up ${
              toast.type === 'badge'
                ? 'bg-gradient-to-r from-brand-600 to-ocean-600 text-white border-brand-500'
                : toast.type === 'error'
                ? 'bg-rose-600 text-white border-rose-500'
                : 'bg-slate-900 text-white border-slate-800'
            }`}
          >
            <div className="flex items-center gap-2">
              {toast.type === 'badge' ? (
                <Award className="h-4 w-4 shrink-0 text-amber-300" />
              ) : (
                <Volume2 className="h-4 w-4 shrink-0 text-brand-300 hidden" />
              )}
              <span>{toast.message}</span>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="rounded-lg p-1 hover:bg-white/15"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
