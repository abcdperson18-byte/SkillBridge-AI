export const SKILL_CATEGORIES = [
  'Communication Skills',
  'Digital Marketing',
  'Programming',
  'Data Analysis',
  'Artificial Intelligence',
  'Graphic Designing',
  'Financial Literacy',
  'Entrepreneurship',
];

export const COURSES = [
  {
    id: 'communication-skills',
    title: 'Communication Skills',
    category: 'Communication Skills',
    level: 'Beginner',
    duration: '4 hrs',
    iconName: 'MessageSquare',
    accent: 'from-violet-500 to-purple-600',
    badgeColor: 'bg-violet-100 text-violet-700',
    tagline: 'Speak clearly, write persuasively, and ace interviews with confidence.',
    description:
      'Master structured speaking, active listening, workplace emails, and storytelling using frameworks like STAR and Pyramid Principle.',
    careerRoles: ['Product Manager', 'Business Analyst', 'Customer Success Lead', 'Team Lead'],
    lessons: [
      {
        id: 'comm-1',
        title: 'Structured Thinking with the STAR & PREP Frameworks',
        duration: '15 min',
        content:
          'Clear communication starts with structure before you speak. Use PREP (Point, Reason, Example, Point) in meetings to state your main takeaway in the first 10 seconds. For interviews, use STAR (Situation, Task, Action, Result) so employers hear measurable impact instead of vague stories.',
        takeaways: [
          'Lead with your core conclusion first, then support with 1–2 reasons.',
          'Quantify your Result in STAR stories (e.g., "reduced wait time by 30%").',
          'Pause for 2 seconds after key points so listeners absorb your message.',
        ],
        example:
          'Weak: "I helped with our college fest." Strong STAR: "When ticket sales lagged 40% (S), I redesigned our Instagram reel funnel (A), lifting registrations by 210 students in 5 days (R)."',
      },
      {
        id: 'comm-2',
        title: 'Active Listening & Workplace Collaboration',
        duration: '15 min',
        content:
          'Great communicators listen to understand, not just to reply. Paraphrase what your teammate said ("So if I hear you right, our deadline risk is API testing?") before proposing solutions. This eliminates rework and builds instant trust.',
        takeaways: [
          'Confirm shared understanding by summarizing next steps in 1 sentence.',
          'Ask open-ended clarifying questions starting with "How" or "What".',
          'Separate facts from assumptions during project disagreements.',
        ],
        example:
          'Try in your next group project: "Before we split tasks, let us confirm what success looks like by Friday."',
      },
      {
        id: 'comm-3',
        title: 'Writing Crisp Emails, Proposals & LinkedIn Outreach',
        duration: '20 min',
        content:
          'Busy hiring managers scan messages in under 8 seconds. Use an action-oriented subject line, 2–3 short paragraphs max, bulleted key details, and one unmistakable call-to-action with a clear timeline.',
        takeaways: [
          'Subject lines should state the topic + purpose (e.g., "Internship Inquiry: Frontend React Portfolio").',
          'Keep paragraphs to 2–3 lines for effortless mobile reading.',
          'End with a specific low-friction question.',
        ],
        example:
          '"Hi Maya — I loved your talk on accessible UX. I built a React study tool with screen-reader support and would appreciate 10 minutes for feedback next Tuesday."',
      },
    ],
    practicalExercise: {
      title: 'Craft a 60-Second STAR Interview Answer',
      prompt:
        'Describe a problem you solved in a class project, club, or daily life using the 4 parts of STAR (Situation, Task, Action, Result). Keep it concise and include at least one concrete outcome.',
      checklist: [
        'Clearly states the Situation and your specific Task',
        'Focuses 50%+ on the Actions YOU took',
        'Includes a measurable or concrete Result',
      ],
    },
    quiz: [
      {
        id: 'comm-q1',
        question: 'In the PREP speaking framework, what should you share FIRST?',
        options: [
          'Background history from the beginning',
          'Your main Point or conclusion',
          'A humorous anecdote',
          'Every supporting statistic',
        ],
        correctIndex: 1,
        explanation: 'PREP starts with your core Point so busy listeners immediately know your takeaway.',
      },
      {
        id: 'comm-q2',
        question: 'Which part of a STAR interview answer proves your real-world impact?',
        options: ['Situation', 'Task', 'Action', 'Result'],
        correctIndex: 3,
        explanation: 'The Result highlights measurable outcomes (time saved, quality improved, users helped).',
      },
      {
        id: 'comm-q3',
        question: 'What makes a professional cold email or outreach message effective?',
        options: [
          'Writing 5 detailed paragraphs about your life story',
          'Vague subject line like "Hello"',
          'Short scannable lines with one clear call-to-action',
          'Attaching 4 large files immediately',
        ],
        correctIndex: 2,
        explanation: 'Short scannable paragraphs and a single clear call-to-action maximize response rates.',
      },
    ],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    category: 'Digital Marketing',
    level: 'Beginner',
    duration: '5 hrs',
    iconName: 'Megaphone',
    accent: 'from-blue-500 to-indigo-600',
    badgeColor: 'bg-blue-100 text-blue-700',
    tagline: 'Grow audiences, run high-ROI campaigns, and measure conversion funnels.',
    description:
      'Learn SEO fundamentals, content strategy, social funnels, email nurturing, and analytics metrics like CTR, CAC, and conversion rate.',
    careerRoles: ['Digital Marketing Specialist', 'Growth Marketer', 'SEO Analyst', 'Content Strategist'],
    lessons: [
      {
        id: 'dm-1',
        title: 'Understanding the AARRR Growth Funnel',
        duration: '15 min',
        content:
          'Modern marketing is a measurable funnel: Acquisition (how users find you), Activation (first great experience), Retention (coming back), Referral (sharing), and Revenue. Improving activation by 10% often beats doubling ad spend.',
        takeaways: [
          'Map every campaign to a single funnel stage.',
          'Track Click-Through Rate (CTR) and Conversion Rate (CVR) separately.',
          'Fix leaky onboarding before buying more traffic.',
        ],
        example:
          'If 1,000 students visit a landing page and 120 sign up, your Activation CVR is 12%.',
      },
      {
        id: 'dm-2',
        title: 'Search Engine Optimization (SEO) & Intent',
        duration: '20 min',
        content:
          'SEO is matching real user search intent—informational ("how to learn python") vs. transactional ("best free python course"). Focus on clear headings, fast page speed, helpful answers, and long-tail keywords with lower competition.',
        takeaways: [
          'Target specific long-tail phrases instead of broad 1-word terms.',
          'Structure pages with one H1, descriptive H2s, and readable meta descriptions.',
          'Solve the searcher’s question within the first screen.',
        ],
        example:
          'Instead of targeting "marketing", target "digital marketing portfolio ideas for freshers".',
      },
      {
        id: 'dm-3',
        title: 'Crafting High-Converting Content & Copy',
        duration: '15 min',
        content:
          'Great copy sells outcomes, not just features. Use the PAS formula: Problem (name their pain), Agitate (why it matters), Solution (show how your product fixes it cleanly). Test two headlines with A/B experiments.',
        takeaways: [
          'Speak directly to one clear audience persona.',
          'Lead with benefits ("Launch your portfolio in a weekend"), not specs.',
          'Change one variable at a time in A/B tests.',
        ],
        example:
          'Feature: "24/7 AI chat." Benefit: "Get unstuck at midnight before your exam with instant step-by-step explanations."',
      },
    ],
    practicalExercise: {
      title: 'Design a Mini Launch Campaign Plan',
      prompt:
        'Imagine launching a free campus skill-sharing workshop. Write: (1) Target audience, (2) A compelling PAS headline + 2-sentence hook, (3) 2 acquisition channels, and (4) 1 metric you will measure.',
      checklist: [
        'Defines a specific target audience',
        'Uses benefit-driven messaging (Problem -> Solution)',
        'Names a concrete measurable metric (e.g., sign-up CVR)',
      ],
    },
    quiz: [
      {
        id: 'dm-q1',
        question: 'If 500 people click your ad and 25 sign up on your page, what is the landing page conversion rate?',
        options: ['2%', '5%', '10%', '20%'],
        correctIndex: 1,
        explanation: '25 / 500 = 0.05, which equals a 5% conversion rate.',
      },
      {
        id: 'dm-q2',
        question: 'Which keyword is the best long-tail SEO target for a new EdTech blog?',
        options: [
          'education',
          'jobs',
          'how to build a data analyst portfolio with no experience',
          'courses',
        ],
        correctIndex: 2,
        explanation: 'Long-tail keywords capture high intent with much lower ranking competition.',
      },
      {
        id: 'dm-q3',
        question: 'In the PAS copywriting framework, what does "P" stand for?',
        options: ['Price', 'Problem', 'Platform', 'Promotion'],
        correctIndex: 1,
        explanation: 'PAS stands for Problem, Agitate, Solution.',
      },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    category: 'Programming',
    level: 'Beginner',
    duration: '8 hrs',
    iconName: 'Code2',
    accent: 'from-indigo-500 to-blue-600',
    badgeColor: 'bg-indigo-100 text-indigo-700',
    tagline: 'Think algorithmically, write clean code, and build real web apps.',
    description:
      'Build rock-solid coding foundations: variables, control flow, functions, data structures, APIs, debugging, and clean modular design.',
    careerRoles: ['Frontend Developer', 'Full-Stack Engineer', 'Software Developer', 'Automation Engineer'],
    lessons: [
      {
        id: 'prog-1',
        title: 'Problem Decomposition & Clean Functions',
        duration: '20 min',
        content:
          'Programming is breaking large problems into small, testable functions. Each function should do one clear job, take explicit inputs, and return predictable outputs without hidden side effects.',
        takeaways: [
          'Write small functions (< 25 lines) with descriptive verb names like calculateScore().',
          'Handle edge cases (empty arrays, missing values) at the top with early returns.',
          'Trace inputs and outputs on paper before typing code.',
        ],
        example:
          'Instead of one giant 100-line script, split into validateInput(), fetchUserData(), and renderSummary().',
      },
      {
        id: 'prog-2',
        title: 'Arrays, Objects & Choosing the Right Structure',
        duration: '25 min',
        content:
          'Arrays store ordered lists (lessons, messages), while Objects/Maps store fast key-value lookups (user scores by ID). Choosing a Map/Object turns slow nested loops into instant O(1) lookups.',
        takeaways: [
          'Use .map(), .filter(), and .reduce() for clean data transformations.',
          'Use Set to track unique completed IDs without duplicates.',
          'Name variables by what they hold: completedCourseIds, not tempData.',
        ],
        example:
          'const completedSet = new Set(completedIds); completedSet.has("prog-1") runs in constant time!',
      },
      {
        id: 'prog-3',
        title: 'Working with APIs, Async/Await & Debugging',
        duration: '25 min',
        content:
          'Modern apps talk to servers over HTTP JSON APIs. Always wrap fetch() calls in try/catch, check response.ok, display loading states, and inspect network payloads in browser DevTools when debugging.',
        takeaways: [
          'Never trust external API data blindly—handle loading, empty, and error states.',
          'Check HTTP status codes (200 OK, 400 Bad Input, 500 Server Error).',
          'Keep secret API keys strictly on the backend server, never in frontend bundles.',
        ],
        example:
          'const res = await fetch("/api/health"); if (!res.ok) throw new Error("Server unavailable");',
      },
    ],
    practicalExercise: {
      title: 'Design a Student Grade & Skill Eligibility Function',
      prompt:
        'Write pseudocode or JavaScript for a function evaluateReadiness(scores) that takes an array of quiz scores (0–100), ignores invalid scores, computes the average, and returns "Job Ready" if average >= 80, "On Track" if >= 60, else "Keep Practicing".',
      checklist: [
        'Handles empty arrays safely without dividing by zero',
        'Correctly calculates the average score',
        'Returns the exact tier label based on thresholds',
      ],
    },
    quiz: [
      {
        id: 'prog-q1',
        question: 'Which JavaScript data structure automatically prevents duplicate values?',
        options: ['Array', 'Set', 'String', 'Number'],
        correctIndex: 1,
        explanation: 'A Set stores only unique values, making it ideal for tracking completed lesson IDs.',
      },
      {
        id: 'prog-q2',
        question: 'Why should API keys like GEMINI_API_KEY stay on a backend server instead of React frontend code?',
        options: [
          'Frontend code cannot read environment variables at all',
          'Anyone inspecting browser network traffic or bundled JS can steal frontend keys',
          'Backend servers make fonts load faster',
          'JSON only works on backend servers',
        ],
        correctIndex: 1,
        explanation: 'Everything shipped to the browser is public; keeping keys on the backend protects your quota and security.',
      },
      {
        id: 'prog-q3',
        question: 'What is the cleanest way to handle an invalid input at the start of a function?',
        options: [
          'Deeply nest 4 if/else blocks',
          'Use an early return guard clause',
          'Ignore it and hope it works',
          'Reload the browser page',
        ],
        correctIndex: 1,
        explanation: 'Early return guard clauses keep nesting shallow and code easy to read.',
      },
    ],
  },
  {
    id: 'data-analysis',
    title: 'Data Analysis',
    category: 'Data Analysis',
    level: 'Intermediate',
    duration: '6 hrs',
    iconName: 'BarChart3',
    accent: 'from-cyan-500 to-blue-600',
    badgeColor: 'bg-cyan-100 text-cyan-700',
    tagline: 'Turn messy spreadsheets into clear insights, KPIs, and executive charts.',
    description:
      'Learn data cleaning, exploratory analysis, SQL mindset, KPI design, and storytelling with charts without misleading audiences.',
    careerRoles: ['Data Analyst', 'Business Intelligence Analyst', 'Operations Analyst', 'Product Analyst'],
    lessons: [
      {
        id: 'da-1',
        title: 'The Data Analysis Workflow: Ask, Clean, Analyze, Share',
        duration: '20 min',
        content:
          '80% of real-world data work is cleaning: fixing missing values, duplicate rows, inconsistent date formats, and outliers. Always define the business question BEFORE opening charts so you avoid vanity metrics.',
        takeaways: [
          'Check for nulls, duplicates, and mixed units (e.g., USD vs INR) first.',
          'Compare Mean vs Median—median resists extreme outliers.',
          'Document every assumption you made while cleaning.',
        ],
        example:
          'If 9 students earn ₹4 LPA and 1 earns ₹50 LPA, mean is ₹8.6 LPA (misleading), while median is ₹4 LPA.',
      },
      {
        id: 'da-2',
        title: 'SQL Thinking: Filtering, Grouping & Joining Tables',
        duration: '20 min',
        content:
          'Every analyst relies on 5 core operations: SELECT (choose columns), WHERE (filter rows), GROUP BY (aggregate per category), JOIN (combine tables by ID), and ORDER BY (rank top performers).',
        takeaways: [
          'Use INNER JOIN when you only want matching records across both tables.',
          'Use LEFT JOIN to keep all students even if they have 0 completed projects.',
          'Filter before aggregating when possible to stay accurate and fast.',
        ],
        example:
          'SELECT skill, AVG(score) FROM quiz_attempts GROUP BY skill ORDER BY AVG(score) DESC;',
      },
      {
        id: 'da-3',
        title: 'Choosing the Right Chart for Clarity',
        duration: '15 min',
        content:
          'Use Line/Area charts for trends over time, Bar charts for comparing categories, Scatter plots for relationships between two numbers, and avoid cluttered 3D pie charts with > 5 slices.',
        takeaways: [
          'Start bar chart Y-axes at 0 so comparisons are visually honest.',
          'Highlight the key insight directly in the chart title.',
          'Label units clearly (%, $, hours).',
        ],
        example:
          'Title "Weekly Study Hours Rose 38% After Project Challenges" is far better than "Chart 1".',
      },
    ],
    practicalExercise: {
      title: 'Diagnose a Drop in Student Course Completion',
      prompt:
        'Suppose course completion dropped from 62% to 38% in Week 3. List 3 data slices or SQL/spreadsheet checks you would run to find the root cause, and which chart you would present to leadership.',
      checklist: [
        'Segments by lesson/module, device type, or difficulty',
        'Checks data quality/tracking issues before jumping to conclusions',
        'Chooses an appropriate chart type with rationale',
      ],
    },
    quiz: [
      {
        id: 'da-q1',
        question: 'Which statistic is least distorted by one extreme outlier value?',
        options: ['Mean', 'Median', 'Range', 'Sum'],
        correctIndex: 1,
        explanation: 'The median is the middle value and is robust against extreme outliers.',
      },
      {
        id: 'da-q2',
        question: 'Which chart is best for showing daily learning XP over the past 30 days?',
        options: ['Pie chart', 'Line or Area chart', 'Radar chart', 'Donut chart'],
        correctIndex: 1,
        explanation: 'Line and area charts excel at showing continuous trends over time.',
      },
      {
        id: 'da-q3',
        question: 'Which SQL join keeps all rows from the left table even when there is no match in the right table?',
        options: ['INNER JOIN', 'LEFT JOIN', 'CROSS JOIN', 'SELF JOIN'],
        correctIndex: 1,
        explanation: 'LEFT JOIN preserves every record from the left table, filling unmatched right columns with NULL.',
      },
    ],
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    category: 'Artificial Intelligence',
    level: 'Intermediate',
    duration: '7 hrs',
    iconName: 'BrainCircuit',
    accent: 'from-purple-600 to-fuchsia-600',
    badgeColor: 'bg-purple-100 text-purple-700',
    tagline: 'Understand ML, LLMs, prompt engineering, and responsible AI applications.',
    description:
      'Demystify machine learning, neural networks, large language models (LLMs), structured prompting, RAG basics, and AI ethics.',
    careerRoles: ['AI Application Engineer', 'Prompt Engineer', 'ML Engineer', 'AI Product Specialist'],
    lessons: [
      {
        id: 'ai-1',
        title: 'How Machine Learning & LLMs Actually Work',
        duration: '20 min',
        content:
          'Traditional code follows explicit rules written by humans. Machine Learning learns patterns from labeled examples. Large Language Models (LLMs) like Gemini predict the next most likely token based on massive context—making them powerful reasoning assistants, though they still require human verification.',
        takeaways: [
          'Supervised learning predicts from labeled input/output pairs.',
          'LLMs generate text token-by-token and can hallucinate when uncertain.',
          'Always verify critical facts, code, and math outputs.',
        ],
        example:
          'Spam filter = Supervised classification. Gemini study mentor = Generative LLM conditioned on your prompt.',
      },
      {
        id: 'ai-2',
        title: 'Prompt Engineering for Reliable Results',
        duration: '20 min',
        content:
          'Great prompts follow RCOT: Role (who the AI should act as), Context (student level & goal), Output format (bullets, table, JSON), and Task constraints (length, tone, examples). Few-shot examples dramatically boost consistency.',
        takeaways: [
          'Specify the audience level (e.g., "explain for a first-year college student").',
          'Request structured output (JSON or numbered steps) for apps.',
          'Iterate on prompts like code—test edge cases!',
        ],
        example:
          '"Act as a senior recruiter (Role). Review my 3-line bio for an entry-level data role (Context) and return 2 strengths and 2 rewrites (Output)."',
      },
      {
        id: 'ai-3',
        title: 'Responsible AI, Privacy & Human-in-the-Loop',
        duration: '15 min',
        content:
          'Building trustworthy AI products means protecting user privacy, checking for bias in training data, avoiding blind automation on high-stakes decisions, and giving users transparency when AI is used.',
        takeaways: [
          'Never send passwords, personal IDs, or private keys in prompts.',
          'Test AI outputs across diverse scenarios to spot bias.',
          'Design AI as a co-pilot that empowers humans, not a black box.',
        ],
        example:
          'SkillBridge AI keeps your GEMINI_API_KEY on the server and explains why career paths match your skills.',
      },
    ],
    practicalExercise: {
      title: 'Write a Structured RCOT Prompt for an AI Tutor',
      prompt:
        'Write a complete prompt using Role, Context, Output Format, and Constraints to make an AI generate a 5-minute revision sheet on any topic you are studying.',
      checklist: [
        'Defines a clear AI Role and learner Context',
        'Specifies exact Output Format (bullets, examples, quiz question)',
        'Adds helpful constraints (length, simplicity, accuracy)',
      ],
    },
    quiz: [
      {
        id: 'ai-q1',
        question: 'What does an LLM hallucination mean?',
        options: [
          'The server runs out of memory',
          'The model confidently generates plausible-sounding but factually false information',
          'The user enters a typo',
          'A database query runs slowly',
        ],
        correctIndex: 1,
        explanation: 'LLMs predict likely text patterns and can occasionally invent non-existent facts, so verification matters.',
      },
      {
        id: 'ai-q2',
        question: 'Which technique improves consistency when you need an LLM to follow a specific format?',
        options: [
          'Using shorter vague words',
          'Providing few-shot examples and explicit output schema',
          'Removing all context',
          'Increasing randomness to maximum',
        ],
        correctIndex: 1,
        explanation: 'Few-shot examples and clear output schemas dramatically improve structured output reliability.',
      },
      {
        id: 'ai-q3',
        question: 'Why should high-stakes career or medical decisions keep a human-in-the-loop?',
        options: [
          'To slow down the website',
          'To ensure accountability, context awareness, and catch bias or errors',
          'Because computers cannot add numbers',
          'To use more electricity',
        ],
        correctIndex: 1,
        explanation: 'Human review catches edge cases, bias, and context nuances that automated models may miss.',
      },
    ],
  },
  {
    id: 'graphic-designing',
    title: 'Graphic Designing',
    category: 'Graphic Designing',
    level: 'Beginner',
    duration: '5 hrs',
    iconName: 'Palette',
    accent: 'from-pink-500 to-purple-600',
    badgeColor: 'bg-pink-100 text-pink-700',
    tagline: 'Master layout hierarchy, typography, color contrast, and UI aesthetics.',
    description:
      'Learn the timeless visual principles behind modern SaaS products, posters, pitch decks, and accessible digital interfaces.',
    careerRoles: ['UI/UX Designer', 'Visual Designer', 'Brand Designer', 'Product Designer'],
    lessons: [
      {
        id: 'gd-1',
        title: 'Visual Hierarchy & The 60-30-10 Color Rule',
        duration: '15 min',
        content:
          'Good design guides the eye effortlessly. Make the primary headline noticeably larger/bolder than body text, group related items with whitespace, and apply the 60-30-10 color rule (60% neutral background, 30% secondary surface, 10% vibrant accent CTA).',
        takeaways: [
          'Whitespace is an active design tool—do not crowd every pixel.',
          'Reserve bright brand accent colors for primary calls-to-action.',
          'Check contrast ratios (>= 4.5:1 for normal text) for accessibility.',
        ],
        example:
          'Clean white/slate background (60%), soft purple-tinted cards (30%), vibrant violet/blue CTA buttons (10%).',
      },
      {
        id: 'gd-2',
        title: 'Typography Pairing & Readability',
        duration: '15 min',
        content:
          'Stick to 1–2 font families maximum: one expressive geometric sans for headings and one ultra-legible sans for body text. Keep line length around 55–75 characters and line-height around 1.5 for comfortable reading.',
        takeaways: [
          'Avoid using more than 2 font families on one screen.',
          'Use weight (Semibold vs Regular) and size before adding extra colors.',
          'Never place thin light-gray text on pale backgrounds.',
        ],
        example:
          'Plus Jakarta Sans (700) for hero headings paired with Inter (400/500) for UI labels and paragraphs.',
      },
      {
        id: 'gd-3',
        title: 'Alignment, Grids & Component Consistency',
        duration: '20 min',
        content:
          'Amateurs place elements by eye; professionals snap everything to an 8px spacing grid (8, 16, 24, 32, 48px). Consistent border radii, shadows, and icon stroke weights immediately make student projects look like real startups.',
        takeaways: [
          'Use consistent spacing multiples (8px / 16px / 24px).',
          'Align card headers, badges, and buttons along clean grid columns.',
          'Match icon style (e.g., all 2px outline icons from Lucide).',
        ],
        example:
          'Every dashboard card uses rounded-2xl (16px) corners and 24px (p-6) internal padding.',
      },
    ],
    practicalExercise: {
      title: 'Critique & Redesign a Cluttered Event Flyer',
      prompt:
        'Suppose a college hackathon poster uses 5 fonts, neon yellow text on white, and zero margins. Write a 4-point redesign plan fixing hierarchy, color palette (60-30-10), typography, and accessibility contrast.',
      checklist: [
        'Addresses typography reduction (max 2 fonts)',
        'Fixes color contrast for readability',
        'Establishes clear visual hierarchy (Title -> Date/Venue -> CTA)',
      ],
    },
    quiz: [
      {
        id: 'gd-q1',
        question: 'In the 60-30-10 design color rule, what is the 10% color used for?',
        options: [
          'Page background',
          'Primary call-to-action buttons and key highlights',
          'Long body paragraphs',
          'Footer copyright text',
        ],
        correctIndex: 1,
        explanation: 'Using the vibrant accent color sparingly (10%) draws instant attention to primary actions.',
      },
      {
        id: 'gd-q2',
        question: 'What is the minimum WCAG AA contrast ratio recommended for standard body text?',
        options: ['1.5:1', '2.5:1', '4.5:1', '12:1'],
        correctIndex: 2,
        explanation: 'WCAG AA specifies at least 4.5:1 contrast ratio for normal body text.',
      },
      {
        id: 'gd-q3',
        question: 'How many font families should a clean modern web interface typically use?',
        options: ['1 to 2', '4 to 5', '7+', 'A different font per card'],
        correctIndex: 0,
        explanation: 'Limiting to 1–2 complementary fonts keeps interfaces cohesive and readable.',
      },
    ],
  },
  {
    id: 'financial-literacy',
    title: 'Financial Literacy',
    category: 'Financial Literacy',
    level: 'Beginner',
    duration: '4 hrs',
    iconName: 'Wallet',
    accent: 'from-emerald-500 to-teal-600',
    badgeColor: 'bg-emerald-100 text-emerald-700',
    tagline: 'Budget smartly, build emergency funds, and understand compounding early.',
    description:
      'Practical personal finance for students and early-career professionals: budgeting, debt traps, taxes, emergency reserves, and long-term investing.',
    careerRoles: ['Financial Analyst', 'FinTech Associate', 'Operations Manager', 'Independent Freelancer'],
    lessons: [
      {
        id: 'fin-1',
        title: 'The 50/30/20 Budget & Emergency Fund',
        duration: '15 min',
        content:
          'Financial confidence starts with directing every paycheck intentionally: ~50% Needs (rent, food, transport), ~30% Wants (dining, hobbies), and >=20% Savings/Investments. First build a 3–6 month emergency fund in a liquid account before taking market risks.',
        takeaways: [
          'Pay yourself first—automate savings on payday.',
          'Keep 3–6 months of essential expenses accessible for emergencies.',
          'Track small recurring subscriptions that quietly drain cashflow.',
        ],
        example:
          'On a ₹30,000/month internship stipend: ₹15,000 needs, ₹9,000 wants, ₹6,000 automated savings.',
      },
      {
        id: 'fin-2',
        title: 'Compound Interest vs. High-Interest Debt',
        duration: '15 min',
        content:
          'Compounding works both ways: investing early multiplies wealth exponentially over decades, while credit card APRs (24–40%) compound against you fast. Always pay credit card balances in full before investing aggressively.',
        takeaways: [
          'Time in the market beats timing the market—starting at age 20 doubles impact.',
          'Use the Rule of 72 (72 / annual return % ≈ years to double money).',
          'Avoid Buy-Now-Pay-Later traps for depreciating wants.',
        ],
        example:
          'At 12% annual return, money doubles roughly every 72 / 12 = 6 years.',
      },
      {
        id: 'fin-3',
        title: 'Diversification, Index Funds & Freelance Taxes',
        duration: '20 min',
        content:
          'Never put all savings into one hot stock or speculative coin. Broad low-cost index funds diversify across dozens or hundreds of companies automatically. If you earn freelance income, set aside 20–30% immediately for taxes.',
        takeaways: [
          'Diversify across asset classes aligned with your time horizon.',
          'Keep investment fees (expense ratios) low.',
          'Maintain a separate savings bucket for freelance/side-project taxes.',
        ],
        example:
          'Receiving a ₹50,000 freelance web project? Immediately move ₹10,000–₹12,500 into a tax & buffer account.',
      },
    ],
    practicalExercise: {
      title: 'Build Your Monthly Student/First-Job Budget Plan',
      prompt:
        'Assume a monthly income of ₹40,000 (or $1,200). Break it into Needs, Wants, Emergency Fund, and Long-Term Investing using 50/30/20, and explain how long it will take to build a 3-month emergency buffer.',
      checklist: [
        'Allocates percentages that sum to 100%',
        'Prioritizes emergency fund before risky investing',
        'Calculates exact months needed to reach the 3-month buffer',
      ],
    },
    quiz: [
      {
        id: 'fin-q1',
        question: 'Using the Rule of 72, about how many years does it take to double your money at an 8% annual return?',
        options: ['4 years', '9 years', '12 years', '18 years'],
        correctIndex: 1,
        explanation: '72 / 8 = 9 years approximately.',
      },
      {
        id: 'fin-q2',
        question: 'What should a beginner build BEFORE investing in volatile assets?',
        options: [
          'A collection of luxury gadgets',
          'A liquid 3–6 month emergency fund',
          'Multiple credit card balances',
          'Margin trading loans',
        ],
        correctIndex: 1,
        explanation: 'An emergency fund prevents you from selling investments at a loss during unexpected expenses.',
      },
      {
        id: 'fin-q3',
        question: 'In the 50/30/20 budget rule, what does the 20% represent?',
        options: ['Entertainment', 'Rent and groceries', 'Savings, debt payoff, and investing', 'Impulse shopping'],
        correctIndex: 2,
        explanation: 'At least 20% goes toward savings, emergency buffers, debt reduction, and investments.',
      },
    ],
  },
  {
    id: 'entrepreneurship',
    title: 'Entrepreneurship',
    category: 'Entrepreneurship',
    level: 'Intermediate',
    duration: '6 hrs',
    iconName: 'Rocket',
    accent: 'from-amber-500 to-orange-600',
    badgeColor: 'bg-amber-100 text-amber-700',
    tagline: 'Validate real customer pain, launch lean MVPs, and pitch like a founder.',
    description:
      'Go from raw idea to validated startup: customer discovery interviews, Lean Canvas, MVP scoping, unit economics, and hackathon-winning pitches.',
    careerRoles: ['Startup Founder', 'Product Innovator', 'Venture Analyst', 'Intrapreneur'],
    lessons: [
      {
        id: 'ent-1',
        title: 'Fall in Love with the Problem, Not Your First Idea',
        duration: '15 min',
        content:
          'Most startups fail because they build something nobody truly needs. Talk to 10–15 target users BEFORE coding. Ask about past behaviors ("Tell me about the last time you struggled to learn a job skill") rather than hypotheticals ("Would you use my app?").',
        takeaways: [
          'Avoid leading questions—listen for real frustration, time lost, or money spent.',
          'Look for "hair-on-fire" problems people already try to solve poorly.',
          'Summarize your value proposition in one crisp sentence.',
        ],
        example:
          'Bad: "Do you like AI tutors?" Good: "How did you prepare for your last technical interview, and where did you get stuck?"',
      },
      {
        id: 'ent-2',
        title: 'Minimum Viable Product (MVP) & Lean Canvas',
        duration: '20 min',
        content:
          'An MVP is the smallest working product that delivers real value and tests your riskiest assumption. Cut 70% of "nice-to-have" features so you can launch in weeks, gather feedback, and iterate rapidly.',
        takeaways: [
          'Focus on 1 core user workflow done wonderfully.',
          'Map Problem, Solution, Unique Value, Channels, and Cost/Revenue on a 1-page Lean Canvas.',
          'Measure real user retention, not just signups.',
        ],
        example:
          'Airbnb started with simple photos of one apartment air mattress—no mobile app, no automated pricing.',
      },
      {
        id: 'ent-3',
        title: 'Unit Economics & Pitching Your Vision',
        duration: '20 min',
        content:
          'A compelling 3-minute pitch tells a crisp story: Hook/Problem -> Why Now -> Your Solution Demo -> Target Market -> Business Model -> Why Your Team Wins. Always know basic unit economics: Customer Acquisition Cost (CAC) must be far below Lifetime Value (LTV).',
        takeaways: [
          'Aim for LTV >= 3x CAC for a healthy sustainable business.',
          'Show a live working prototype instead of only slide mockups.',
          'Practice answering tough judge questions concisely in 30 seconds.',
        ],
        example:
          '"Traditional degrees teach theory; 60% of graduates lack project portfolios. SkillBridge AI turns learning into guided projects + career roadmaps."',
      },
    ],
    practicalExercise: {
      title: 'Write a 1-Minute Startup Elevator Pitch',
      prompt:
        'Pick a problem students face in your college or community. Write a structured elevator pitch covering: (1) Problem, (2) Target Customer, (3) MVP Solution, and (4) How it sustains itself (Revenue/Impact).',
      checklist: [
        'States a clear, painful problem with real context',
        'Describes a focused MVP rather than an overloaded wish list',
        'Explains how the venture creates sustainable value',
      ],
    },
    quiz: [
      {
        id: 'ent-q1',
        question: 'Which customer interview question gives you the most honest validation?',
        options: [
          '"Would you pay $10 for this awesome app?"',
          '"Walk me through the last time you tried to solve this problem."',
          '"Don’t you think AI makes everything better?"',
          '"Would you rate my idea 10/10?"',
        ],
        correctIndex: 1,
        explanation: 'Asking about past concrete behavior uncovers genuine pain instead of polite compliments.',
      },
      {
        id: 'ent-q2',
        question: 'What is the primary goal of an MVP (Minimum Viable Product)?',
        options: [
          'Build every possible feature before launching',
          'Deliver core value quickly to test assumptions with real users',
          'Design a complex logo for 3 months',
          'Avoid talking to customers',
        ],
        correctIndex: 1,
        explanation: 'An MVP validates core user value as fast as possible with minimal wasted effort.',
      },
      {
        id: 'ent-q3',
        question: 'For healthy SaaS unit economics, how should Customer Lifetime Value (LTV) compare to Acquisition Cost (CAC)?',
        options: ['LTV should be lower than CAC', 'LTV equals 0.5x CAC', 'LTV should be at least 3x CAC', 'They are unrelated'],
        correctIndex: 2,
        explanation: 'A common benchmark for sustainable growth is LTV >= 3x CAC.',
      },
    ],
  },
];
