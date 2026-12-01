import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

dotenv.config({ path: path.join(rootDir, '.env') });

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.1-flash-lite';
const FALLBACK_MODELS = [
  GEMINI_MODEL,
  'gemini-3.1-flash-lite',
  'gemini-3-flash-preview',
  'gemini-flash-lite-latest',
  'gemini-flash-latest',
].filter((m, idx, arr) => Boolean(m) && arr.indexOf(m) === idx);

app.use(cors());
app.use(express.json({ limit: '1mb' }));

function getApiKey() {
  const key = (process.env.GEMINI_API_KEY || '').trim();
  if (
    !key ||
    key === 'your_google_gemini_api_key_here' ||
    key === 'PASTE_YOUR_GEMINI_API_KEY_HERE'
  ) {
    return null;
  }
  return key;
}

function parseJsonResponse(rawText) {
  const cleaned = rawText
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
    }
    throw new Error('Gemini returned malformed JSON.');
  }
}

async function callGemini({ systemInstruction, contents, jsonMode = false, temperature = 0.7 }) {
  const apiKey = getApiKey();
  if (!apiKey) {
    const err = new Error(
      'GEMINI_API_KEY is not configured. Add your Google Gemini API key to the .env file in the project root and restart the server.'
    );
    err.status = 503;
    err.code = 'MISSING_API_KEY';
    throw err;
  }

  const body = {
    contents,
    generationConfig: {
      temperature,
      maxOutputTokens: 4096,
      ...(jsonMode ? { responseMimeType: 'application/json' } : {}),
    },
  };

  if (systemInstruction) {
    body.systemInstruction = {
      parts: [{ text: systemInstruction }],
    };
  }

  let lastErr = null;

  for (const modelName of FALLBACK_MODELS) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      modelName
    )}:generateContent`;

    let response;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 18000);
    try {
      response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
    } catch (fetchErr) {
      lastErr = new Error(
        fetchErr?.name === 'AbortError'
          ? 'Gemini model timed out; trying fallback or please retry.'
          : 'Unable to reach Google Gemini API. Check your internet connection and try again.'
      );
      lastErr.status = 502;
      lastErr.code = 'AI_UNAVAILABLE';
      continue;
    } finally {
      clearTimeout(timeoutId);
    }

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const apiMsg = data?.error?.message || `Gemini API returned status ${response.status}`;
      const isAuthErr = response.status === 401 || response.status === 403;
      const err = new Error(apiMsg);
      err.status = isAuthErr ? 401 : 502;
      err.code = isAuthErr ? 'INVALID_API_KEY' : 'AI_UNAVAILABLE';
      if (isAuthErr) throw err;

      lastErr = err;
      // Retry next fallback model on transient 429/5xx or deprecated 404 model
      if (response.status === 404 || response.status === 429 || response.status >= 500) {
        continue;
      }
      throw err;
    }

    const text =
      data?.candidates?.[0]?.content?.parts
        ?.map((part) => part.text || '')
        .join('')
        .trim() || '';

    if (!text) {
      lastErr = new Error('Gemini returned an empty response. Please rephrase your prompt and try again.');
      lastErr.status = 502;
      lastErr.code = 'EMPTY_RESPONSE';
      continue;
    }

    return text;
  }

  throw lastErr || new Error('All configured Gemini models are currently unavailable.');
}

function handleAiError(res, err) {
  const status = err.status || 500;
  res.status(status).json({
    error: err.message || 'An unexpected AI service error occurred.',
    code: err.code || 'AI_ERROR',
    setupHint:
      err.code === 'MISSING_API_KEY' || err.code === 'INVALID_API_KEY'
        ? 'Create a .env file from .env.example, set GEMINI_API_KEY=your_key, and restart the backend server.'
        : undefined,
  });
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'SkillBridge AI Backend',
    aiConfigured: Boolean(getApiKey()),
    model: GEMINI_MODEL,
  });
});

app.post('/api/ai/chat', async (req, res) => {
  try {
    const { messages = [], topic = 'General Learning', simpleMode = true, studentProfile = {} } = req.body || {};

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Please enter a message to ask SkillBridge AI.', code: 'BAD_REQUEST' });
    }

    const systemInstruction = [
      'You are SkillBridge AI, an encouraging, crystal-clear personal learning mentor for students building job-ready skills.',
      simpleMode
        ? 'Explain difficult concepts in plain, beginner-friendly language using short paragraphs, relatable real-world analogies, and bullet points.'
        : 'Provide thorough, structured, industry-accurate explanations with practical examples.',
      `Current focus topic: ${topic}.`,
      studentProfile?.name ? `Student name: ${studentProfile.name}.` : '',
      studentProfile?.careerGoal ? `Student career goal: ${studentProfile.careerGoal}.` : '',
      'Always end with a practical tip, quick self-check question, or next action the student can try.',
    ]
      .filter(Boolean)
      .join(' ');

    const contents = messages.slice(-12).map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: String(m.content || '') }],
    }));

    const reply = await callGemini({ systemInstruction, contents, temperature: 0.7 });
    res.json({ reply, model: GEMINI_MODEL });
  } catch (err) {
    handleAiError(res, err);
  }
});

app.post('/api/ai/study-plan', async (req, res) => {
  try {
    const { topic, level = 'Beginner', hoursPerDay = 1.5, days = 7, goal = 'Build practical job-ready skills' } =
      req.body || {};

    if (!topic || !String(topic).trim()) {
      return res.status(400).json({ error: 'Please specify a topic for your study plan.', code: 'BAD_REQUEST' });
    }

    const clampedDays = Math.min(14, Math.max(3, Number(days) || 7));
    const prompt = `Create a personalized ${clampedDays}-day study plan for a ${level} student learning "${topic}" with ${hoursPerDay} hours per day. Goal: "${goal}".
Return ONLY valid JSON matching this exact structure:
{
  "title": "string",
  "summary": "string",
  "days": [
    {
      "day": 1,
      "focus": "string",
      "tasks": ["string", "string", "string"],
      "practiceTip": "string",
      "duration": "${hoursPerDay} hrs"
    }
  ]
}`;

    const raw = await callGemini({
      systemInstruction: 'You are an expert curriculum designer. Output strictly valid JSON only.',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      jsonMode: true,
      temperature: 0.5,
    });

    const plan = parseJsonResponse(raw);
    res.json({ plan });
  } catch (err) {
    handleAiError(res, err);
  }
});

app.post('/api/ai/quiz', async (req, res) => {
  try {
    const { topic = 'Programming', difficulty = 'Beginner', count = 5 } = req.body || {};
    const qCount = Math.min(10, Math.max(3, Number(count) || 5));

    const prompt = `Generate a ${difficulty}-level practical multiple-choice quiz on "${topic}" with ${qCount} questions.
Focus on real-world understanding, not rote trivia.
Return ONLY valid JSON matching this exact structure:
{
  "title": "string",
  "topic": "${topic}",
  "difficulty": "${difficulty}",
  "questions": [
    {
      "id": "q1",
      "question": "string",
      "options": ["option A", "option B", "option C", "option D"],
      "correctIndex": 0,
      "explanation": "Clear 1-2 sentence explanation of why this is correct."
    }
  ]
}`;

    const raw = await callGemini({
      systemInstruction: 'You are an assessment expert. Always output strictly valid JSON with 4 options per question.',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      jsonMode: true,
      temperature: 0.6,
    });

    const quiz = parseJsonResponse(raw);
    res.json({ quiz });
  } catch (err) {
    handleAiError(res, err);
  }
});

app.post('/api/ai/feedback', async (req, res) => {
  try {
    const { promptTask, studentResponse, skill = 'General' } = req.body || {};
    if (!studentResponse || !String(studentResponse).trim()) {
      return res.status(400).json({ error: 'Please write your answer or solution before requesting feedback.', code: 'BAD_REQUEST' });
    }

    const prompt = `Review a student's practical exercise submission for the skill "${skill}".
Task: "${promptTask || 'Practical skill exercise'}"
Student submission:
"""
${studentResponse}
"""
Return ONLY valid JSON matching:
{
  "score": 85,
  "scoreLabel": "Strong Progress",
  "strengths": ["string", "string"],
  "improvements": ["string", "string"],
  "nextStep": "One clear actionable next step for the student."
}`;

    const raw = await callGemini({
      systemInstruction: 'You are a supportive practical skills coach giving honest, beginner-friendly feedback in JSON.',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      jsonMode: true,
      temperature: 0.5,
    });

    const feedback = parseJsonResponse(raw);
    res.json({ feedback });
  } catch (err) {
    handleAiError(res, err);
  }
});

app.post('/api/ai/projects', async (req, res) => {
  try {
    const { skill = 'Programming', difficulty = 'Beginner', interests = [], goal = 'Get job-ready' } = req.body || {};

    const prompt = `Generate 3 practical, portfolio-worthy real-world projects for a student learning "${skill}" at the "${difficulty}" level.
Student interests: ${interests.length ? interests.join(', ') : 'Technology and career growth'}. Career goal: ${goal}.
Return ONLY valid JSON matching:
{
  "projects": [
    {
      "title": "string",
      "skill": "${skill}",
      "difficulty": "${difficulty}",
      "estimatedHours": 6,
      "description": "2-3 sentence real-world problem statement.",
      "objectives": ["string", "string", "string"],
      "deliverables": ["string", "string"],
      "tools": ["string", "string"]
    }
  ]
}`;

    const raw = await callGemini({
      systemInstruction: 'You design real-world industry-aligned student projects. Return strictly valid JSON.',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      jsonMode: true,
      temperature: 0.75,
    });

    const result = parseJsonResponse(raw);
    res.json({ projects: result.projects || [] });
  } catch (err) {
    handleAiError(res, err);
  }
});

app.post('/api/ai/career', async (req, res) => {
  try {
    const {
      interests = [],
      currentSkills = [],
      completedCourses = [],
      experienceLevel = 'Beginner',
      careerGoal = '',
    } = req.body || {};

    const prompt = `Analyze this student's profile and create personalized career guidance, skill gap analysis, and a practical learning roadmap.
Interests: ${interests.join(', ') || 'Problem solving, technology'}
Current skills: ${currentSkills.join(', ') || 'Foundational digital literacy'}
Completed SkillBridge courses: ${completedCourses.join(', ') || 'None yet'}
Experience level: ${experienceLevel}
Stated career goal: ${careerGoal || 'Explore high-growth job roles'}

Available SkillBridge courses to reference when helpful:
Communication Skills, Digital Marketing, Programming, Data Analysis, Artificial Intelligence, Graphic Designing, Financial Literacy, Entrepreneurship.

Return ONLY valid JSON matching:
{
  "summary": "2-3 sentence encouraging personalized career assessment.",
  "recommendedCareers": [
    {
      "title": "string",
      "matchScore": 88,
      "demand": "High Demand",
      "salaryRange": "Entry-level market context",
      "whyItFits": "string",
      "requiredSkills": ["string", "string", "string", "string"],
      "missingSkills": ["string", "string"]
    }
  ],
  "skillGapRadar": [
    { "skill": "string", "currentLevel": 45, "targetLevel": 85 }
  ],
  "resources": [
    {
      "title": "string",
      "type": "Course | Project | Practice",
      "targetSkill": "string",
      "description": "string"
    }
  ],
  "roadmap": [
    {
      "phase": "Phase 1",
      "timeframe": "Weeks 1-4",
      "title": "string",
      "milestones": ["string", "string", "string"]
    }
  ]
}`;

    const raw = await callGemini({
      systemInstruction:
        'You are a career strategist & technical recruiter. Produce realistic, actionable career roadmaps in strictly valid JSON. Include 3 recommendedCareers, 6 skillGapRadar items, 4 resources, and 3 roadmap phases.',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      jsonMode: true,
      temperature: 0.6,
    });

    const guidance = parseJsonResponse(raw);
    res.json({ guidance });
  } catch (err) {
    handleAiError(res, err);
  }
});

app.post('/api/ai/solution', async (req, res) => {
  try {
    const {
      title = 'Practical Task',
      skill = 'General',
      promptText = '',
      difficulty = 'Beginner',
      userAttempt = '',
    } = req.body || {};

    if (!promptText || !String(promptText).trim()) {
      return res.status(400).json({
        error: 'Please provide a problem statement or prompt to generate an AI solution.',
        code: 'BAD_REQUEST',
      });
    }

    const prompt = `Provide a clear, educational step-by-step solution for a ${difficulty}-level student working on "${title}" (${skill}).
Task description: "${promptText}"
${userAttempt ? `Student's current draft/notes:\n"""\n${userAttempt}\n"""\nBuild on or clarify where needed.` : ''}

Return ONLY valid JSON matching this exact structure:
{
  "title": "string",
  "approachSummary": "2-sentence plain-language explanation of the strategy.",
  "steps": ["Step 1 ...", "Step 2 ...", "Step 3 ...", "Step 4 ..."],
  "exampleSolution": "A concrete, ready-to-adapt model solution, code snippet, or template.",
  "proTips": ["string", "string"]
}`;

    const raw = await callGemini({
      systemInstruction:
        'You are SkillBridge AI, a practical mentor who teaches by showing clear step-by-step solutions and real-world templates in strictly valid JSON.',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      jsonMode: true,
      temperature: 0.55,
    });

    const solution = parseJsonResponse(raw);
    res.json({ solution });
  } catch (err) {
    handleAiError(res, err);
  }
});

// Serve built Vite frontend when running in production (`npm start`)
const distDir = path.join(rootDir, 'dist');
if (fs.existsSync(path.join(distDir, 'index.html'))) {
  app.use(express.static(distDir));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  const configured = Boolean(getApiKey());
  console.log(`\n🚀 SkillBridge AI API running at http://localhost:${PORT}`);
  console.log(`   Gemini AI Status: ${configured ? `Ready (${GEMINI_MODEL})` : 'GEMINI_API_KEY missing — check .env'}\n`);
});
