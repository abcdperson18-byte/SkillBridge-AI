import React from 'react';
import {
  Accessibility,
  Contrast,
  HelpCircle,
  Keyboard,
  Type,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function AccessibilityDrawer() {
  const {
    state,
    accessibilityDrawerOpen,
    setAccessibilityDrawerOpen,
    updateAccessibility,
    speakingId,
    speak,
    stopSpeaking,
  } = useApp();

  if (!accessibilityDrawerOpen) return null;

  const { textSize, highContrast, beginnerGuides, ttsRate } = state.accessibility;

  const readCurrentPage = () => {
    const main = document.getElementById('main-content');
    const text = main ? main.innerText.slice(0, 2500) : 'SkillBridge AI learning platform.';
    speak(text, 'page-reader');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Accessibility Settings"
    >
      <div className="hc-surface flex h-full w-full max-w-md flex-col bg-white shadow-2xl border-l border-slate-200">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="rounded-xl bg-brand-100 p-2 text-brand-700">
              <Accessibility className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold">Accessibility Studio</h2>
              <p className="hc-muted text-xs text-slate-500">Shortcut: Alt + A anytime</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setAccessibilityDrawerOpen(false)}
            className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            aria-label="Close accessibility panel"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-6">
          {/* Text Size */}
          <section className="space-y-2.5">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Type className="h-4 w-4 text-brand-600" />
              <span>Text Size</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { key: 'normal', label: 'Normal (100%)' },
                { key: 'large', label: 'Large (112%)' },
                { key: 'xlarge', label: 'XL (125%)' },
              ].map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => updateAccessibility({ textSize: opt.key })}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                    textSize === opt.key
                      ? 'border-brand-600 bg-brand-600 text-white shadow-sm'
                      : 'hc-card border-slate-200 bg-slate-50 text-slate-700 hover:border-brand-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </section>

          {/* High Contrast */}
          <section className="hc-card rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Contrast className="mt-0.5 h-5 w-5 text-brand-600" />
                <div>
                  <p className="text-sm font-semibold">High Contrast Mode</p>
                  <p className="hc-muted text-xs text-slate-500">
                    Boosts text & border contrast for low-vision readability.
                  </p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={highContrast}
                onClick={() => updateAccessibility({ highContrast: !highContrast })}
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition ${
                  highContrast ? 'bg-brand-600' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white transition ${
                    highContrast ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </section>

          {/* Beginner Guides */}
          <section className="hc-card rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <HelpCircle className="mt-0.5 h-5 w-5 text-ocean-600" />
                <div>
                  <p className="text-sm font-semibold">Beginner Guide Tips</p>
                  <p className="hc-muted text-xs text-slate-500">
                    Shows clear step-by-step instructions at the top of each page.
                  </p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={beginnerGuides}
                onClick={() => updateAccessibility({ beginnerGuides: !beginnerGuides })}
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition ${
                  beginnerGuides ? 'bg-ocean-600' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white transition ${
                    beginnerGuides ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </section>

          {/* Text-to-Speech */}
          <section className="hc-card space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Volume2 className="h-4 w-4 text-brand-600" />
                <span>Text-to-Speech (Read Aloud)</span>
              </div>
              <span className="text-xs font-medium text-brand-600">{ttsRate}x speed</span>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={readCurrentPage}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-ocean-600 px-4 py-2.5 text-xs font-semibold text-white hover:opacity-95 transition"
              >
                <Volume2 className="h-4 w-4" />
                {speakingId === 'page-reader' ? 'Reading Page...' : 'Read Current Page'}
              </button>
              {speakingId && (
                <button
                  type="button"
                  onClick={stopSpeaking}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-300 bg-rose-50 px-3 py-2.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                >
                  <VolumeX className="h-4 w-4" />
                  Stop
                </button>
              )}
            </div>

            <div>
              <label htmlFor="tts-rate-select" className="hc-muted block text-xs text-slate-600 mb-1">
                Voice Speed
              </label>
              <select
                id="tts-rate-select"
                value={ttsRate}
                onChange={(e) => updateAccessibility({ ttsRate: Number(e.target.value) })}
                className="hc-input w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium"
              >
                <option value={0.85}>0.85x (Relaxed)</option>
                <option value={1}>1.0x (Standard)</option>
                <option value={1.2}>1.2x (Brisk)</option>
              </select>
            </div>
          </section>

          {/* Keyboard Navigation Guide */}
          <section className="hc-card rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Keyboard className="h-4 w-4 text-ocean-600" />
              <span>Keyboard Navigation</span>
            </div>
            <ul className="hc-muted space-y-1 text-xs text-slate-600">
              <li><kbd className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-slate-800">Tab</kbd> / <kbd className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-slate-800">Shift+Tab</kbd> — Move between interactive controls</li>
              <li><kbd className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-slate-800">Alt + A</kbd> — Toggle Accessibility Studio</li>
              <li><kbd className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-slate-800">Esc</kbd> — Close open modals or drawers</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
