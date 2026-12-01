import React, { useState } from 'react';
import {
  BookmarkPlus,
  Bot,
  CalendarDays,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Send,
  Sparkles,
  Trash2,
  User,
  Volume2,
  Wand2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SKILL_CATEGORIES } from '../data/coursesData';
import { askAiAssistant, generateAiStudyPlan, getAiFeedback } from '../services/api';
import AiStatusBanner from '../components/AiStatusBanner';

const QUICK_PROMPTS = [
  'Explain APIs and REST in super simple words with a real-life analogy.',
  'How do I start building a Data Analysis portfolio with zero experience?',
  'Give me 3 tips to answer "Tell me about yourself" in an interview.',
  'What is the difference between Machine Learning and Prompt Engineering?',
];

function stripBulletPrefix(text) {
  return String(text || '').replace(/^[•\-*·]\s*/, '').trim();
}

function renderInlineFormatting(line) {
  const parts = String(line).split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx} className="font-bold">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={idx} className="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-xs text-slate-900">
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function FormattedMessage({ content }) {
  const lines = String(content || '').split('\n');
  return (
    <div className="space-y-1.5">
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={i} className="h-1" />;
        const isBullet = /^[-*•]\s+/.test(trimmed);
        if (isBullet) {
          return (
            <div key={i} className="flex items-start gap-2 pl-1">
              <span className="mt-0.5 text-brand-600 font-bold">•</span>
              <span>{renderInlineFormatting(trimmed.replace(/^[-*•]\s+/, ''))}</span>
            </div>
          );
        }
        return <p key={i}>{renderInlineFormatting(line)}</p>;
      })}
    </div>
  );
}

export default function AssistantPage() {
  const { state, recordAiInteraction, saveStudyPlan, speak, speakingId, pushToast } = useApp();

  const [activeTab, setActiveTab] = useState('chat');

  // Chat state
  const [topic, setTopic] = useState(state.profile.interests[0] || 'General Learning');
  const [simpleMode, setSimpleMode] = useState(true);
  const [input, setInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState(null);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      content: `Hi ${state.profile.name}! I'm your SkillBridge AI mentor powered by Google Gemini. Ask me to explain any tough concept simply, help with a project, or prepare for interviews.`,
    },
  ]);

  // Study Plan state
  const [planForm, setPlanForm] = useState({
    topic: state.profile.interests[0] || 'Programming',
    level: state.profile.experienceLevel || 'Beginner',
    days: 7,
    hoursPerDay: 1.5,
    goal: state.profile.careerGoal || 'Get job-ready with practical projects',
  });
  const [planLoading, setPlanLoading] = useState(false);
  const [planError, setPlanError] = useState(null);
  const [generatedPlan, setGeneratedPlan] = useState(null);

  // Instant Feedback state
  const [feedbackForm, setFeedbackForm] = useState({
    skill: state.profile.interests[0] || 'Communication Skills',
    promptTask: 'Write a 3-sentence introduction pitch for an internship application.',
    studentResponse: '',
  });
  const [feedbackLoading, setFeedbackLoading] = useState(false);
  const [feedbackError, setFeedbackError] = useState(null);
  const [feedbackResult, setFeedbackResult] = useState(null);

  const sendMessage = async (textOverride) => {
    const text = (textOverride !== undefined ? textOverride : input).trim();
    if (!text || chatLoading) return;

    const userMsg = { id: `u-${Date.now()}`, role: 'user', content: text };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    if (textOverride === undefined) setInput('');
    setChatLoading(true);
    setChatError(null);

    try {
      const apiMessages = updatedMessages
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({ role: m.role, content: m.content }));

      const data = await askAiAssistant({
        messages: apiMessages,
        topic,
        simpleMode,
        studentProfile: {
          name: state.profile.name,
          careerGoal: state.profile.careerGoal,
        },
      });

      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: 'assistant', content: data.reply },
      ]);
      recordAiInteraction();
    } catch (err) {
      setChatError(err);
    } finally {
      setChatLoading(false);
    }
  };

  const handleGeneratePlan = async (e) => {
    e.preventDefault();
    setPlanLoading(true);
    setPlanError(null);
    try {
      const data = await generateAiStudyPlan(planForm);
      setGeneratedPlan(data.plan);
      recordAiInteraction();
      pushToast('Personalized study plan ready!');
    } catch (err) {
      setPlanError(err);
    } finally {
      setPlanLoading(false);
    }
  };

  const handleGetFeedback = async (e) => {
    e.preventDefault();
    setFeedbackLoading(true);
    setFeedbackError(null);
    try {
      const data = await getAiFeedback(feedbackForm);
      setFeedbackResult(data.feedback);
      recordAiInteraction();
    } catch (err) {
      setFeedbackError(err);
    } finally {
      setFeedbackLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Mode Switcher */}
      <div className="hc-card flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-3 shadow-card">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'chat', label: 'AI Tutor Chat', icon: MessageCircle },
            { id: 'plan', label: 'Study Plan Generator', icon: CalendarDays },
            { id: 'feedback', label: 'Instant Answer Feedback', icon: Wand2 },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-shadow ${
                  active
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

        <div className="flex items-center gap-2 text-xs text-slate-500 hc-muted px-2">
          <Bot className="h-4 w-4 text-brand-600" />
          <span>Powered securely via backend Gemini API</span>
        </div>
      </div>

      {/* TAB 1: AI TUTOR CHAT */}
      {activeTab === 'chat' && (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Controls & Quick Prompts */}
          <div className="lg:col-span-4 space-y-4">
            <div className="hc-card rounded-2xl border border-slate-200 bg-white p-5 shadow-card space-y-4">
              <h3 className="font-display text-base font-bold">Learning Context</h3>

              <div>
                <label htmlFor="ai-topic-select" className="hc-muted block text-xs font-semibold text-slate-600 mb-1.5">
                  Focus Subject
                </label>
                <select
                  id="ai-topic-select"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="hc-input w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium"
                >
                  <option value="General Learning">General Learning</option>
                  {SKILL_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3 hc-card">
                <div>
                  <p className="text-xs font-bold">Simple Language Mode</p>
                  <p className="hc-muted text-[11px] text-slate-500">
                    Uses analogies &amp; plain English
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={simpleMode}
                  onClick={() => setSimpleMode((s) => !s)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                    simpleMode ? 'bg-brand-600' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                      simpleMode ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold text-slate-700 hc-muted">Try asking:</p>
                <div className="space-y-2">
                  {QUICK_PROMPTS.map((q, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => sendMessage(q)}
                      disabled={chatLoading}
                      className="hc-card w-full rounded-xl border border-slate-200 bg-slate-50/80 p-3 text-left text-xs font-medium text-slate-700 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-800 transition"
                    >
                      “{q}”
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Chat Thread */}
          <div className="lg:col-span-8 flex flex-col hc-card rounded-2xl border border-slate-200 bg-white shadow-card overflow-hidden min-h-[540px]">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-ocean-600 text-white">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold">SkillBridge Personal Tutor</p>
                  <p className="hc-muted text-[11px] text-slate-500">
                    Topic: {topic} · {simpleMode ? 'Beginner-Friendly' : 'Deep Dive'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMessages((prev) => prev.slice(0, 1));
                  setChatError(null);
                }}
                className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-500 hover:bg-slate-100"
              >
                <Trash2 className="h-3.5 w-3.5" /> Clear
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-5 max-h-[460px]">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    {!isUser && (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                        <Bot className="h-4 w-4" />
                      </div>
                    )}

                    <div
                      className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        isUser
                          ? 'bg-brand-600 bg-gradient-to-r from-brand-600 to-ocean-600 text-white whitespace-pre-wrap'
                          : 'hc-card border border-slate-200 bg-slate-50 text-slate-800'
                      }`}
                    >
                      {isUser ? <p>{msg.content}</p> : <FormattedMessage content={msg.content} />}
                      {!isUser && (
                        <div className="mt-2 flex justify-end">
                          <button
                            type="button"
                            onClick={() => speak(msg.content, msg.id)}
                            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-brand-700 hover:bg-brand-100/70 transition"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                            <span>{speakingId === msg.id ? 'Stop' : 'Read Aloud'}</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {isUser && (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-ocean-100 text-ocean-700">
                        <User className="h-4 w-4" />
                      </div>
                    )}
                  </div>
                );
              })}

              {chatLoading && (
                <div className="flex items-center gap-2 text-xs font-medium text-brand-700">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Gemini AI is thinking...</span>
                </div>
              )}

              {chatError && <AiStatusBanner error={chatError} onRetry={() => setChatError(null)} />}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="border-t border-slate-100 p-4 flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything — e.g., 'Explain SQL JOINs with a student example'"
                aria-label="Ask SkillBridge AI a question"
                className="hc-input flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-brand-500 focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                disabled={chatLoading || !input.trim()}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-ocean-600 px-5 py-3 text-sm font-bold text-white disabled:opacity-50 hover:opacity-95 transition"
              >
                <Send className="h-4 w-4" />
                <span className="hidden sm:inline">Ask AI</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TAB 2: STUDY PLAN GENERATOR */}
      {activeTab === 'plan' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleGeneratePlan}
            className="hc-card lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4"
          >
            <h3 className="font-display text-lg font-bold">Generate Personalized Study Plan</h3>
            <p className="hc-muted text-xs text-slate-500">
              Gemini builds a realistic day-by-day schedule tailored to your available hours.
            </p>

            <div>
              <label htmlFor="plan-topic" className="block text-xs font-semibold mb-1">
                Skill or Topic
              </label>
              <input
                id="plan-topic"
                type="text"
                required
                value={planForm.topic}
                onChange={(e) => setPlanForm({ ...planForm, topic: e.target.value })}
                placeholder="e.g. React & JavaScript, Data Analysis with SQL"
                className="hc-input w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="plan-level" className="block text-xs font-semibold mb-1">
                  Current Level
                </label>
                <select
                  id="plan-level"
                  value={planForm.level}
                  onChange={(e) => setPlanForm({ ...planForm, level: e.target.value })}
                  className="hc-input w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm"
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
              <div>
                <label htmlFor="plan-days" className="block text-xs font-semibold mb-1">
                  Duration (Days)
                </label>
                <select
                  id="plan-days"
                  value={planForm.days}
                  onChange={(e) => setPlanForm({ ...planForm, days: Number(e.target.value) })}
                  className="hc-input w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm"
                >
                  <option value={3}>3 Days (Sprint)</option>
                  <option value={5}>5 Days (Workweek)</option>
                  <option value={7}>7 Days (1 Week)</option>
                  <option value={14}>14 Days (2 Weeks)</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="plan-hours" className="block text-xs font-semibold mb-1">
                Hours per Day ({planForm.hoursPerDay} hrs)
              </label>
              <input
                id="plan-hours"
                type="range"
                min="0.5"
                max="4"
                step="0.5"
                value={planForm.hoursPerDay}
                onChange={(e) => setPlanForm({ ...planForm, hoursPerDay: Number(e.target.value) })}
                className="w-full accent-brand-600"
              />
            </div>

            <div>
              <label htmlFor="plan-goal" className="block text-xs font-semibold mb-1">
                Outcome Goal
              </label>
              <input
                id="plan-goal"
                type="text"
                value={planForm.goal}
                onChange={(e) => setPlanForm({ ...planForm, goal: e.target.value })}
                className="hc-input w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={planLoading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-ocean-600 py-3 text-sm font-bold text-white hover:opacity-95 disabled:opacity-60 transition"
            >
              {planLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              <span>{planLoading ? 'Generating Study Plan...' : 'Create AI Study Plan'}</span>
            </button>
          </form>

          <div className="lg:col-span-7 space-y-4">
            {planError && <AiStatusBanner error={planError} />}

            {generatedPlan ? (
              <div className="hc-card rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-bold">{generatedPlan.title}</h3>
                    <p className="hc-muted text-sm text-slate-600 mt-1">{generatedPlan.summary}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        speak(
                          `${generatedPlan.title}. ${generatedPlan.summary}`,
                          'study-plan-tts'
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold hover:bg-slate-50"
                    >
                      <Volume2 className="h-4 w-4 text-brand-600" />
                      <span>Read</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => saveStudyPlan(generatedPlan)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-brand-700"
                    >
                      <BookmarkPlus className="h-4 w-4" />
                      <span>Save Plan</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  {(generatedPlan.days || []).map((d) => (
                    <div
                      key={d.day}
                      className="hc-card rounded-2xl border border-slate-200 bg-slate-50/80 p-4 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-brand-100 px-3 py-0.5 text-xs font-bold text-brand-700">
                          Day {d.day} · {d.duration}
                        </span>
                        <span className="font-display text-sm font-bold text-slate-800">{d.focus}</span>
                      </div>
                      <ul className="space-y-1 text-xs text-slate-700 hc-muted">
                        {(d.tasks || []).map((t, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 shrink-0 text-emerald-600" />
                            <span>{t}</span>
                          </li>
                        ))}
                      </ul>
                      {d.practiceTip && (
                        <p className="text-xs font-medium text-ocean-700 bg-ocean-50 rounded-lg px-3 py-1.5">
                          Practice Tip: {d.practiceTip}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="hc-card flex h-full min-h-[340px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/70 p-8 text-center">
                <CalendarDays className="h-10 w-10 text-brand-400 mb-3" />
                <h4 className="font-display text-base font-bold">Your AI Study Plan Appears Here</h4>
                <p className="hc-muted mt-1 max-w-sm text-xs text-slate-500">
                  Fill out your topic, duration, and daily study time on the left to generate a
                  personalized plan with Gemini.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: INSTANT PRACTICE FEEDBACK */}
      {activeTab === 'feedback' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleGetFeedback}
            className="hc-card lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4"
          >
            <h3 className="font-display text-lg font-bold">Instant AI Practice Feedback</h3>
            <p className="hc-muted text-xs text-slate-500">
              Submit any practice answer, elevator pitch, SQL query, or code explanation for instant
              coaching.
            </p>

            <div>
              <label htmlFor="fb-skill" className="block text-xs font-semibold mb-1">
                Skill Area
              </label>
              <select
                id="fb-skill"
                value={feedbackForm.skill}
                onChange={(e) => setFeedbackForm({ ...feedbackForm, skill: e.target.value })}
                className="hc-input w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm"
              >
                {SKILL_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="fb-task" className="block text-xs font-semibold mb-1">
                Prompt / Exercise Question
              </label>
              <input
                id="fb-task"
                type="text"
                value={feedbackForm.promptTask}
                onChange={(e) => setFeedbackForm({ ...feedbackForm, promptTask: e.target.value })}
                className="hc-input w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label htmlFor="fb-response" className="block text-xs font-semibold mb-1">
                Your Answer
              </label>
              <textarea
                id="fb-response"
                rows={5}
                required
                value={feedbackForm.studentResponse}
                onChange={(e) =>
                  setFeedbackForm({ ...feedbackForm, studentResponse: e.target.value })
                }
                placeholder="Write your answer here..."
                className="hc-input w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={feedbackLoading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-ocean-600 py-3 text-sm font-bold text-white hover:opacity-95 disabled:opacity-60 transition"
            >
              {feedbackLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Wand2 className="h-4 w-4" />
              )}
              <span>{feedbackLoading ? 'Evaluating Answer...' : 'Get Instant AI Feedback'}</span>
            </button>
          </form>

          <div className="lg:col-span-6 space-y-4">
            {feedbackError && <AiStatusBanner error={feedbackError} />}

            {feedbackResult ? (
              <div className="hc-card rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 hc-muted">AI Evaluation</p>
                    <h4 className="font-display text-xl font-bold">{feedbackResult.scoreLabel}</h4>
                  </div>
                  <span className="rounded-2xl bg-brand-100 px-4 py-2 font-display text-xl font-extrabold text-brand-700">
                    {feedbackResult.score}/100
                  </span>
                </div>

                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 space-y-1.5">
                  <p className="text-xs font-bold text-emerald-800">What Worked Well</p>
                  <ul className="space-y-1 text-xs text-emerald-900">
                    {(feedbackResult.strengths || []).map((s, i) => (
                      <li key={i}>• {stripBulletPrefix(s)}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 space-y-1.5">
                  <p className="text-xs font-bold text-amber-800">How to Level Up</p>
                  <ul className="space-y-1 text-xs text-amber-900">
                    {(feedbackResult.improvements || []).map((s, i) => (
                      <li key={i}>• {stripBulletPrefix(s)}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-ocean-50 border border-ocean-200 p-4 text-xs text-ocean-900">
                  <strong>Next Step:</strong> {feedbackResult.nextStep}
                </div>
              </div>
            ) : (
              <div className="hc-card flex h-full min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/70 p-8 text-center">
                <Wand2 className="h-10 w-10 text-ocean-400 mb-3" />
                <h4 className="font-display text-base font-bold">Instant Feedback &amp; Coaching</h4>
                <p className="hc-muted mt-1 max-w-sm text-xs text-slate-500">
                  Submit a practice solution on the left and Gemini AI will highlight strengths, gaps,
                  and your next improvement step.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
