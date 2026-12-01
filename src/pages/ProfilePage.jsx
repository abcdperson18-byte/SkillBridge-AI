import React, { useState } from 'react';
import {
  Accessibility,
  CheckCircle2,
  Database,
  Download,
  RotateCcw,
  Save,
  User,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SKILL_CATEGORIES } from '../data/coursesData';

export default function ProfilePage() {
  const {
    state,
    updateProfile,
    updateAccessibility,
    isFirebaseConfigured,
    resetProgress,
    pushToast,
  } = useApp();

  const [form, setForm] = useState({ ...state.profile });

  const toggleInterest = (skill) => {
    setForm((prev) => ({
      ...prev,
      interests: prev.interests.includes(skill)
        ? prev.interests.filter((s) => s !== skill)
        : [...prev.interests, skill],
    }));
  };

  const toggleCurrentSkill = (skill) => {
    setForm((prev) => ({
      ...prev,
      currentSkills: prev.currentSkills.includes(skill)
        ? prev.currentSkills.filter((s) => s !== skill)
        : [...prev.currentSkills, skill],
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile(form);
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `skillbridge-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast('Exported your learning profile & progress JSON!');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Student Information & Interests Form */}
        <form
          onSubmit={handleSave}
          className="hc-card lg:col-span-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-card space-y-5"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-ocean-600 text-white">
                <User className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-display text-xl font-extrabold">Student Profile</h2>
                <p className="hc-muted text-xs text-slate-500">
                  Your interests power Dashboard course recommendations &amp; AI Career Guidance.
                </p>
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-ocean-600 px-5 py-2.5 text-xs font-bold text-white hover:opacity-95 transition"
            >
              <Save className="h-4 w-4" />
              <span>Save Changes</span>
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="prof-name" className="block text-xs font-bold mb-1">
                Full Name
              </label>
              <input
                id="prof-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="hc-input w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label htmlFor="prof-email" className="block text-xs font-bold mb-1">
                Email Address
              </label>
              <input
                id="prof-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="hc-input w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label htmlFor="prof-edu" className="block text-xs font-bold mb-1">
                Education / Current Role
              </label>
              <input
                id="prof-edu"
                type="text"
                value={form.education}
                onChange={(e) => setForm({ ...form, education: e.target.value })}
                className="hc-input w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label htmlFor="prof-goal" className="block text-xs font-bold mb-1">
                Target Career Goal
              </label>
              <input
                id="prof-goal"
                type="text"
                value={form.careerGoal}
                onChange={(e) => setForm({ ...form, careerGoal: e.target.value })}
                className="hc-input w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="prof-bio" className="block text-xs font-bold mb-1">
              Short Bio
            </label>
            <textarea
              id="prof-bio"
              rows={3}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="hc-input w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm"
            />
          </div>

          {/* Interests */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-700 hc-muted">
              Selected Learning Interests (click to toggle)
            </p>
            <div className="flex flex-wrap gap-2">
              {SKILL_CATEGORIES.map((skill) => {
                const active = form.interests.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleInterest(skill)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                      active
                        ? 'border-brand-600 bg-brand-600 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-brand-300'
                    }`}
                  >
                    {active && <CheckCircle2 className="h-3.5 w-3.5" />}
                    <span>{skill}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Current Skills */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-700 hc-muted">
              Skills You Already Practice
            </p>
            <div className="flex flex-wrap gap-2">
              {SKILL_CATEGORIES.map((skill) => {
                const active = form.currentSkills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleCurrentSkill(skill)}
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
        </form>

        {/* Right Side: Persistence, Accessibility Quick Prefs, Demo Controls */}
        <div className="lg:col-span-4 space-y-6">
          <div className="hc-card rounded-3xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
            <div className="flex items-center gap-2 font-display text-base font-bold">
              <Database className="h-5 w-5 text-brand-600" />
              <span>Progress Persistence</span>
            </div>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 text-xs text-emerald-900">
              <strong>Storage Mode:</strong>{' '}
              {isFirebaseConfigured ? 'Firebase Firestore + Local Backup' : 'Browser localStorage (Active)'}
            </div>
            <p className="hc-muted text-xs text-slate-600">
              All completed lessons, quizzes, projects, XP, badges, and profile settings save
              automatically.
            </p>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-100"
              >
                <Download className="h-4 w-4" />
                <span>Export Progress JSON</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Reset all SkillBridge AI progress and XP to starter defaults?')) {
                    resetProgress();
                  }
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 py-2.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Reset Demo Progress</span>
              </button>
            </div>
          </div>

          <div className="hc-card rounded-3xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
            <div className="flex items-center gap-2 font-display text-base font-bold">
              <Accessibility className="h-5 w-5 text-ocean-600" />
              <span>Accessibility Preferences</span>
            </div>
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span>Text Size</span>
                <select
                  aria-label="Profile text size selector"
                  value={state.accessibility.textSize}
                  onChange={(e) => updateAccessibility({ textSize: e.target.value })}
                  className="hc-input rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-semibold"
                >
                  <option value="normal">Normal</option>
                  <option value="large">Large</option>
                  <option value="xlarge">Extra Large</option>
                </select>
              </div>
              <label className="flex items-center justify-between cursor-pointer">
                <span>High Contrast Mode</span>
                <input
                  type="checkbox"
                  checked={state.accessibility.highContrast}
                  onChange={(e) => updateAccessibility({ highContrast: e.target.checked })}
                  className="h-4 w-4 accent-brand-600"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span>Beginner Helper Guides</span>
                <input
                  type="checkbox"
                  checked={state.accessibility.beginnerGuides}
                  onChange={(e) => updateAccessibility({ beginnerGuides: e.target.checked })}
                  className="h-4 w-4 accent-brand-600"
                />
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
