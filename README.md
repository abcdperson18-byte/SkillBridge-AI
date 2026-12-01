# SkillBridge AI – Learn, Practice & Get Job-Ready

An AI-powered educational SaaS platform built with **React + Vite**, **Tailwind CSS**, **Recharts**, **Lucide React**, **Node.js / Express**, and the **Google Gemini API**.

---

## Key Features

1. **9 Complete Pages**:
   - **Home** (`#home`): Hero launchpad + **"Why SkillBridge AI?"** hackathon problem/solution showcase.
   - **Student Dashboard** (`#dashboard`): Learning progress, daily goals, XP & skill mastery Recharts visualizations, ongoing & recommended courses.
   - **AI Learning Assistant** (`#assistant`): Real Gemini AI tutor chat, Simple Language Mode, Study Plan Generator, and Instant Practice Feedback.
   - **Courses** (`#courses`): 8 career-ready skill modules (Communication Skills, Digital Marketing, Programming, Data Analysis, Artificial Intelligence, Graphic Designing, Financial Literacy, Entrepreneurship) with lessons, practical exercises, AI feedback, and quizzes.
   - **Practice Zone** (`#practice`): Built-in skill quizzes + Gemini AI custom quiz generator with scoring & accuracy chart.
   - **Project Lab** (`#projects`): Beginner, Intermediate, and Advanced real-world projects + Gemini AI project idea generator.
   - **Career Guidance** (`#career`): Dynamic career path matching, skill gap chart, recommended resources, and 3-phase career roadmap.
   - **Achievements** (`#achievements`): XP levels, daily streaks, daily challenges, unlockable badges, and live leaderboard.
   - **Profile** (`#profile`): Student preferences, interests, localStorage / optional Firebase persistence, and JSON export.

2. **Accessibility Studio (`Alt + A`)**:
   - Text resizing (`Normal 100%`, `Large 112%`, `XL 125%`)
   - High Contrast mode
   - Browser Text-to-Speech (`speechSynthesis`) read-aloud controls on pages, lessons, AI replies, and quizzes
   - Beginner Guide helper banner toggle
   - Keyboard navigation & skip-to-content support

3. **Security First**:
   - `GEMINI_API_KEY` is read **exclusively on the Express backend (`server/index.js`)** and never exposed in frontend code.

---

## Setup & Running Locally

### Prerequisites
- **Node.js 18+ LTS** (with `npm`) — download from [https://nodejs.org](https://nodejs.org) if not yet installed.
- A free **Google Gemini API Key** from [https://aistudio.google.com/apikey](https://aistudio.google.com/apikey).

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Open `.env` and add your Gemini API key:
```env
GEMINI_API_KEY=your_actual_gemini_api_key_here
GEMINI_MODEL=gemini-3.1-flash-lite
PORT=5000
```
> Optional: Fill in `VITE_FIREBASE_*` keys in `.env` to enable Firestore cloud sync. If left blank, SkillBridge AI automatically uses browser `localStorage`.

### 3. Run the Application (Frontend + Secure AI Backend)
```bash
npm run dev
```
- Frontend (Vite + React): `http://localhost:5173`
- Backend AI API (Express): `http://localhost:5000` (proxied automatically via `/api`)

### 4. Production Build & Start
```bash
npm run build
npm start
```
Then open `http://localhost:5000`.
