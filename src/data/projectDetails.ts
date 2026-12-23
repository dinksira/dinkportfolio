/**
 * Structured project detail content, derived from the project write-ups:
 * enderas.md · Relavo.md · delta_labs.md · Health_Adviaor.md
 *
 * Keyed by the project ids in src/data/profile.ts. Nothing here replaces the
 * existing project data — it only expands what the detail pages show.
 */

export interface FeatureGroup {
  title: string;
  items: string[];
}

export interface FlowStep {
  title: string;
  items: string[];
}

export interface StackLayer {
  layer: string;
  tech: string;
}

export interface Metric {
  value: string;
  label: string;
}

export interface RoleNote {
  title: string;
  note: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectDetail {
  overview: string;
  client?: string;
  platform?: string;
  status?: string;
  featureGroups: FeatureGroup[];
  flow: FlowStep[];
  stack: StackLayer[];
  metrics: Metric[];
  roles?: RoleNote[];
  principles?: string[];
  future?: string[];
  extraLinks?: ProjectLink[];
}

export const projectDetails: Record<number, ProjectDetail> = {
  1: {
    overview:
      'The Enderas Auction System is an enterprise-grade platform built to digitize and manage the complete auction lifecycle for Enderas National PLC, an Ethiopian government enterprise. It covers everything from user registration and KYC verification to asset evaluation, bidding, payment processing, winner selection, and reporting across web, admin, and mobile applications.',
    client: 'Enderas National PLC',
    platform: 'Web · Admin · Mobile',
    featureGroups: [
      {
        title: 'Authentication & security',
        items: [
          'Mobile OTP registration & login',
          'JWT access/refresh flow',
          'RBAC with 7 roles',
          'bcrypt hashing',
          'SQL injection prevention',
        ],
      },
      {
        title: 'Auction lifecycle',
        items: [
          'Asset submission with ownership verification',
          'Multi-stage evaluation pipeline',
          'Multi-asset lot auctions',
          'Closed bidding with deadline enforcement',
          'Auto-close background job',
          'Timestamp tie-breaking',
        ],
      },
      {
        title: 'Financial',
        items: [
          'Addis Pay gateway integration',
          'Manual receipt upload & finance review',
          'CPO (Competitive Procurement Order) management',
          'Payment-gated document access',
        ],
      },
      {
        title: 'Operations',
        items: [
          'KYC workflow (upload → review → approve/reject)',
          'In-app, SMS & email notifications',
          'Full audit logging',
          'Staff & role management',
          'PDF/Excel reporting',
        ],
      },
      {
        title: 'Platform',
        items: [
          'Bilingual (English & Amharic)',
          'Responsive web design',
          'Cross-platform mobile (Android 10+ / iOS 15+)',
          'Zero hardcoded configuration',
        ],
      },
    ],
    flow: [
      {
        title: 'Clients',
        items: [
          'Frontend — React + Vite',
          'Admin dashboard — React + Vite',
          'Mobile app — React Native + Expo',
        ],
      },
      {
        title: 'REST API v1',
        items: [
          'Node.js + Express',
          'RBAC engine & middleware',
          'Auction auto-close job',
          'Bilingual API (English & Amharic)',
        ],
      },
      {
        title: 'Data & services',
        items: [
          'MySQL (Aiven) via Sequelize',
          'Redis (Upstash) for RBAC caching & sessions',
          'File storage for uploaded documents',
        ],
      },
    ],
    stack: [
      { layer: 'Backend', tech: 'Node.js + Express.js' },
      { layer: 'Database', tech: 'MySQL (Aiven)' },
      { layer: 'ORM', tech: 'Sequelize' },
      { layer: 'Cache', tech: 'Redis (Upstash)' },
      { layer: 'Auth', tech: 'JWT + OTP' },
      { layer: 'Frontend', tech: 'React + Vite' },
      { layer: 'Admin', tech: 'React + Vite' },
      { layer: 'Mobile', tech: 'React Native + Expo' },
    ],
    metrics: [
      { value: '7', label: 'RBAC roles' },
      { value: '3', label: 'Client applications' },
      { value: '23', label: 'Database tables' },
      { value: '2', label: 'Languages (EN / AM)' },
      { value: '0', label: 'Hardcoded configuration' },
    ],
    roles: [
      {
        title: 'Super Administrator',
        note: 'Full system access, evaluation approval, auction publication',
      },
      { title: 'Auction Manager', note: 'Create auctions, manage bids & winners' },
      { title: 'Evaluation Officer', note: 'Schedule inspections, complete valuations' },
      { title: 'Finance Officer', note: 'Approve/reject payments' },
      {
        title: 'Customer Service Officer',
        note: 'KYC review, asset ownership review, CPO management',
      },
      { title: 'Bidder', note: 'Browse auctions, make payments, submit bids' },
      { title: 'Asset Owner', note: 'Submit assets, track approval status' },
    ],
  },

  2: {
    overview:
      'Relavo is an AI-powered relationship health platform designed for agencies and small businesses. It moves beyond traditional CRM by proactively detecting at-risk clients before they churn. By analyzing touchpoints, payment history, and communication trends, Relavo gives every client a Health Score and AI-driven suggestions for outreach.',
    platform: 'Web',
    featureGroups: [
      {
        title: 'Predictive health scoring',
        items: [
          'Proprietary algorithm weighing silence, invoice delays, and sentiment',
          'Real-time health score from 0 to 100',
        ],
      },
      {
        title: 'AI-powered briefings',
        items: [
          'One-click executive summaries before your next client meeting',
          'Prepared by LLMs (Llama 3.3 / Claude)',
        ],
      },
      {
        title: 'Automated email drafter',
        items: [
          'Context-aware email generation for outreach',
          'Tailored to the client’s current risk level',
        ],
      },
      {
        title: 'Contextual account assistant',
        items: [
          'Interactive AI chat specialized in your client data',
          'Answers specific questions about relationship history',
        ],
      },
      {
        title: 'Financial integration',
        items: [
          'Real-time tracking of invoices and payment status',
          'Payment health directly impacts relationship metrics',
        ],
      },
    ],
    flow: [
      {
        title: 'Frontend',
        items: ['React dashboard', 'Vite · Tailwind CSS · Zustand'],
      },
      {
        title: 'Backend',
        items: ['Node.js REST API', 'Express · Supabase client'],
      },
      {
        title: 'AI service',
        items: ['Python + FastAPI microservice', 'Groq SDK · OpenRouter'],
      },
      {
        title: 'Data',
        items: ['Supabase (PostgreSQL + Auth)', 'Client records, invoices & interaction history'],
      },
    ],
    stack: [
      { layer: 'Frontend', tech: 'React, Vite, Tailwind CSS, Zustand' },
      { layer: 'Backend', tech: 'Node.js, Express, Supabase Client' },
      { layer: 'AI service', tech: 'Python, FastAPI, Groq SDK, OpenRouter' },
      { layer: 'Database', tech: 'Supabase (PostgreSQL + Auth)' },
      { layer: 'Icons & UI', tech: 'Lucide React, Framer Motion' },
    ],
    metrics: [
      { value: '5', label: 'Core features' },
      { value: '3', label: 'Services' },
      { value: '0–100', label: 'Client health score' },
    ],
  },

  3: {
    overview:
      'Delta Labs is a single monorepo holding every surface of the product. One FastAPI service owns the domain and data layer, and four clients consume it over a versioned /v1 API: REST + WebSocket, authenticated with short-lived access tokens plus rotating refresh cookies, and authorized per organization through role-based access. The web app also hosts the shared design system every other client follows, so a capability looks and feels the same on the web, in the desktop shell, or on mobile.',
    platform: 'Web · Desktop · Mobile · Admin',
    status: 'Active development',
    featureGroups: [
      {
        title: 'Identity & access',
        items: [
          'Email-OTP and Google sign-in',
          'JWT access + rotating refresh cookies',
          'Per-organization RBAC',
          'Multi-tenant onboarding & tenancy requests',
        ],
      },
      {
        title: 'Learning & courses',
        items: [
          'Enrolled courses & dashboards',
          'Course Q&A · community chat · live Q&A',
          'Personal & community roadmaps',
          'Specializations · certifications · tutorials',
        ],
      },
      {
        title: 'School & classroom',
        items: [
          'Schools, classrooms & rosters',
          'Class pages',
          'Marketplace offers',
          'Parent / student / staff flows',
        ],
      },
      {
        title: 'Competition & live duels',
        items: [
          'Competitions & live duels',
          'Redis-backed realtime fabric',
          'Live leaderboards',
          'Host question composer',
          'Prize & wallet settlement',
        ],
      },
      {
        title: 'Community & feed',
        items: [
          'Ranked feed with signals',
          'Chatrooms',
          'Bookmarks & notifications',
          'Help & support · AI assistant',
        ],
      },
      {
        title: 'Personal toolkit',
        items: ['Library', 'Planner', 'Research', 'Rent lab', 'Wallet & transactions', 'Settings'],
      },
    ],
    flow: [
      {
        title: 'Client surfaces',
        items: [
          'Web app — Next.js 15 · React 19',
          'Desktop — Electron 31',
          'Mobile — Flutter · Drift',
          'Admin console — Next.js',
        ],
      },
      {
        title: 'Delta Labs API',
        items: [
          'FastAPI · /v1 · REST + WebSocket',
          'Auth & RBAC: JWT · OTP · per-org roles',
          'Media service: ffmpeg pipeline',
        ],
      },
      {
        title: 'Data & realtime',
        items: [
          'MongoDB (async motor)',
          'Redis — cache, presence, live-duel fabric',
        ],
      },
    ],
    stack: [
      { layer: 'Backend', tech: 'FastAPI · Python 3.11 · Uvicorn' },
      { layer: 'Data', tech: 'MongoDB (async motor) · Redis' },
      { layer: 'Web', tech: 'Next.js 15 · React 19 · Tailwind v4 · TypeScript' },
      { layer: 'Admin', tech: 'Next.js 15 · React 19 · TanStack Query' },
      { layer: 'Desktop', tech: 'Electron 31 · Vite 5 · React 19 · Tailwind v4' },
      { layer: 'Mobile', tech: 'Flutter · Riverpod 3 · go_router · dio · Drift' },
      { layer: 'Media', tech: 'ffmpeg (Docker)' },
      { layer: 'Auth', tech: 'JWT · rotating refresh cookies · OTP · Google' },
    ],
    metrics: [
      { value: '24', label: 'Web feature modules' },
      { value: '90+', label: 'App Router pages' },
      { value: '30', label: 'API route modules' },
      { value: '37', label: 'Backend domain packages' },
      { value: '16', label: 'Mobile feature areas' },
      { value: '80+', label: 'Frontend test suites' },
      { value: '7 · 56 · 65 · 13', label: 'Atoms · molecules · organisms · templates' },
    ],
    principles: [
      'One API, many clients. Feature parity is the default; a capability is not shipped until every active surface supports it.',
      'Tokens over hardcoded values. Colors, spacing, radii, and typography come from design tokens.',
      'Reuse before creation. The component catalog is the source of truth: new UI is added to the library, documented, then consumed.',
      'Atomic layering is enforced. Atoms → Molecules → Organisms → Templates → Pages, with no upward imports.',
      'Accessibility is a requirement. Dialogs trap and restore focus, popovers dismiss on Escape and outside press, live regions announce updates, and every control has an accessible name.',
      'Small, single-purpose units. Files stay under 500 lines and functions near 50.',
      'Test what users do. Behavior is asserted through accessible roles and names, not implementation details.',
    ],
    extraLinks: [
      { label: 'Web App', href: 'https://delta-labs-pi.vercel.app' },
      { label: 'Admin Console', href: 'https://delta-labs-admin.vercel.app' },
      { label: 'API', href: 'https://delta-labs.onrender.com' },
    ],
  },

  4: {
    overview:
      'Health Advisor is an Android-based mobile application designed to provide personalized health guidance through an integrated chatbot and a structured communication channel between users and doctors. Built with Java for backend logic, XML for UI design, and a local database for secure data storage, it makes basic healthcare advice and doctor interaction more accessible.',
    platform: 'Android',
    featureGroups: [
      {
        title: 'Built-in chatbot',
        items: ['Instant health tips', 'Symptom guidance'],
      },
      {
        title: 'Two user roles',
        items: [
          'Formal User — chat with the bot, browse health information, consult doctors',
          'Doctor — respond to user queries, offer recommendations, manage their profile',
        ],
      },
      {
        title: 'User authentication',
        items: ['Secure registration and login for both roles'],
      },
      {
        title: 'Data storage',
        items: [
          'Integrated database for user information',
          'Chat history and medical records',
        ],
      },
      {
        title: 'User-friendly interface',
        items: ['XML-based layouts for a clean, responsive design'],
      },
    ],
    flow: [
      {
        title: 'User / Doctor',
        items: ['Registers or logs in as one of the two roles'],
      },
      {
        title: 'Frontend',
        items: ['XML layouts + Activities/Fragments', 'Handles user interactions'],
      },
      {
        title: 'Backend',
        items: ['Java logic', 'Chatbot logic, role-based access, data processing'],
      },
      {
        title: 'Database',
        items: ['Stores user data, chat logs, and medical information'],
      },
    ],
    stack: [
      { layer: 'Language', tech: 'Java' },
      { layer: 'UI design', tech: 'XML' },
      { layer: 'Database', tech: 'Local database' },
      { layer: 'Platform', tech: 'Android' },
    ],
    metrics: [
      { value: '2', label: 'User roles' },
      { value: '1', label: 'Built-in chatbot' },
      { value: '3', label: 'Architecture layers' },
      { value: 'Android', label: 'Platform' },
    ],
    future: [
      'Cloud databases for real-time updates',
      'AI-powered chatbot for more accurate medical guidance',
      'Push notifications for doctor responses',
      'Appointment booking system',
      'Multi-language support',
    ],
  },
};
