export class AiServiceError extends Error {
  constructor(message, code = 'AI_ERROR', setupHint = '') {
    super(message);
    this.name = 'AiServiceError';
    this.code = code;
    this.setupHint = setupHint;
  }
}

async function postJson(endpoint, payload) {
  let response;
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 45000);
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw new AiServiceError(
        'The AI request took too long to respond. Please click retry.',
        'TIMEOUT',
        'Check that the backend server is running and your Gemini API quota is active.'
      );
    }
    throw new AiServiceError(
      'Cannot connect to the SkillBridge AI backend server. Make sure the backend server is running on port 5000 (run "npm run dev").',
      'NETWORK_ERROR',
      'Run "npm run dev" in your terminal to start both the Vite frontend and Express AI backend.'
    );
  } finally {
    window.clearTimeout(timeoutId);
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new AiServiceError(
      data.error || `Request failed with status ${response.status}`,
      data.code || 'AI_ERROR',
      data.setupHint || ''
    );
  }
  return data;
}

export async function checkBackendHealth() {
  try {
    const res = await fetch('/api/health');
    if (!res.ok) return { ok: false, aiConfigured: false };
    return await res.json();
  } catch {
    return { ok: false, aiConfigured: false, offline: true };
  }
}

export async function askAiAssistant(payload) {
  return postJson('/api/ai/chat', payload);
}

export async function generateAiStudyPlan(payload) {
  return postJson('/api/ai/study-plan', payload);
}

export async function generateAiQuiz(payload) {
  return postJson('/api/ai/quiz', payload);
}

export async function getAiFeedback(payload) {
  return postJson('/api/ai/feedback', payload);
}

export async function generateAiProjects(payload) {
  return postJson('/api/ai/projects', payload);
}

export async function generateAiCareerGuidance(payload) {
  return postJson('/api/ai/career', payload);
}

export async function generateAiSolution(payload) {
  return postJson('/api/ai/solution', payload);
}
