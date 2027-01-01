export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  filterGroup: "saas" | "ai" | "fintech";
  subtitle: string;
  metrics: string[];
  description: string;
  architectureNote?: string;
  highlights: string[];
  originLabel: string;
  technologies: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  workMode?: string;
  type: "work" | "education";
  badge: string;
  summary: string;
  highlights: string[];
  technologies?: string[];
  link?: {
    label: string;
    url: string;
  };
}

export interface ServiceItem {
  number: string;
  title: string;
  audience: string;
  description: string;
  deliverables: string[];
}

export interface SkillCategory {
  title: string;
  code: string;
  description: string;
  skills: string[];
}

export const siteConfig = {
  name: "Mohammad Syied Bin Salim",
  shortName: "Syied Bin Salim",
  monogram: "SB",
  role: "Full-Stack Software Engineer",
  tagline: "Enterprise Multi-Tenant SaaS · Full-Stack TypeScript · AI Systems",
  heroHeadline:
    "Calm, durable software for multi-tenant enterprise & intelligent systems.",
  heroSummary:
    "Full-Stack Software Engineer with 3+ years of production experience building schema-isolated multi-tenant ERPs, EdTech platforms, and AI-enabled web & mobile applications with React, Next.js, TypeScript, Node.js, and PostgreSQL.",
  currentRoleNote:
    "Currently architecting core multi-tenant ERP & accounting systems at XPONENT InfoSystem. Previously remote SDE at Tale Wallet.",
  location: "Chattogram, Bangladesh",
  timezone: "UTC+6",
  availability: "Open to Remote Roles & Selected Client Projects",
  availabilityDetail:
    "100% remote worldwide (async-friendly, contractor/EOR or full-time). Available for SaaS, EdTech, AI, and high-ownership product engineering.",
  email: "syiedbinsalim@gmail.com",
  phone: "+880 1641-560254",
  website: "https://syied.netlify.app",
  resumeUrl:
    "https://docs.google.com/document/d/1IDR8jyGDgTUm3mcQZxaIggSls9belqTMcZmV-gbfjU8/export?format=pdf",
  resumeViewUrl:
    "https://docs.google.com/document/d/1IDR8jyGDgTUm3mcQZxaIggSls9belqTMcZmV-gbfjU8/edit?usp=sharing",
  upworkUrl:
    "https://www.upwork.com/freelancers/~01e3de116879853a55?mp_source=share",
  socials: {
    github: "https://github.com/mdriyadmr968",
    linkedin: "https://linkedin.com/in/syied",
    discord: "https://discord.com/users/mdriyad1743",
    twitter: "https://twitter.com/RIYAD06342231",
  },
  metrics: [
    { value: "3+ yrs", label: "Production & Remote Delivery" },
    { value: "50+", label: "Isolated PostgreSQL Tenants" },
    { value: "150+", label: "Data Models & 70+ RBAC Perms" },
    { value: "45%", label: "API Load Cut via Redis Caching" },
  ],
};

export const services: ServiceItem[] = [
  {
    number: "01",
    title: "Multi-Tenant SaaS & ERP Architecture",
    audience: "For B2B Founders & Engineering Teams",
    description:
      "Designing clean, isolated multi-tenant backends that scale without codebase forks—covering PostgreSQL schema isolation, dynamic pooling, RBAC, audit trails, and double-entry financial workflows.",
    deliverables: [
      "Schema-per-tenant PostgreSQL & Prisma architecture",
      "Modular Turborepo monorepo & plugin extensions",
      "Granular RBAC, tenant suspension & multi-org auth",
    ],
  },
  {
    number: "02",
    title: "End-to-End Full-Stack Product Engineering",
    audience: "For Startups & Client MVPs",
    description:
      "Taking complex web and mobile products from database design to polished, fast UI—including payment gateways, adaptive video streaming, role-based dashboards, and automated CI/CD.",
    deliverables: [
      "Next.js 15 (App Router) + React 19 + TypeScript",
      "Stripe, AamarPay & webhook-verified checkouts",
      "Accessible, responsive UI with TanStack & Tailwind",
    ],
  },
  {
    number: "03",
    title: "Applied AI & Performance Optimization",
    audience: "For AI-Native & High-Traffic Apps",
    description:
      "Integrating grounded LLMs (pgvector RAG, streaming tutors, pre-flight audits) and eliminating production bottlenecks through Redis caching, SQL optimization, and edge inference.",
    deliverables: [
      "Grounded Gemini / LLM pipelines & pgvector search",
      "Redis query caching & latency reduction (45–60%)",
      "On-device mobile AI (LiteRT / React Native)",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "oikik-erp",
    number: "01",
    title: "Oikik ERP",
    category: "Enterprise SaaS & Accounting",
    filterGroup: "saas",
    subtitle: "Multi-Tenant Cloud ERP & Double-Entry Accounting Monorepo",
    metrics: ["50+ Tenants", "150+ Models / Tenant", "5+ Industry Verticals"],
    description:
      "Flagship multi-tenant enterprise ERP monorepo engineered at XPONENT InfoSystem—supporting strict double-entry accounting, IFRS 18 reporting, procurement, and HRMS payroll across 50+ isolated PostgreSQL tenant schemas.",
    architectureNote:
      "Designed a render-time extension merge architecture in Turborepo (`packages/extensions`) with JSON-backed dynamic custom fields and auto-generated Zod schemas, turning new client customizations into a 15-minute config task without forking core ERP code.",
    highlights: [
      "Architected a modular Turborepo monorepo (`apps/erp`, `packages/db`, `auth`, `core`, `ui`, `extensions`) supporting Manufacturing, Garments, Agro, Real Estate, and Tea Garden verticals without core forks.",
      "Built no-code tenant customization with JSON-backed custom fields, auto-generated Zod validation & TanStack Table columns, label overrides, and per-tenant feature flags cached via `React.cache()`.",
      "Engineered IFRS 18 Chart of Accounts, 13 voucher types with multi-step approvals, concurrency-safe partial GRN invoicing inside `$transaction`, and 23+ real-time financial reports.",
      "Implemented 4-layer tenant suspension enforcement, holding-company multi-org switching, granular RBAC (70+ permissions), and an automated migration runner across 50+ tenant databases.",
    ],
    originLabel: "Production ERP · XPONENT",
    technologies: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Turborepo",
      "PostgreSQL 15+",
      "Prisma",
      "Redis",
      "Zod",
      "TanStack Table",
      "Docker",
    ],
    image: "/images/oikikbooks-preview.svg",
    liveUrl: "https://www.oikikerp.com/",
    featured: true,
  },
  {
    id: "prayogik-lms",
    number: "02",
    title: "Prayogik LMS",
    category: "EdTech & Payments",
    filterGroup: "saas",
    subtitle: "Full-Stack Learning Platform with Adaptive Video & Dual Payments",
    metrics: ["Mux Adaptive Video", "AamarPay + Stripe", "Bengali / BDT Native"],
    description:
      "Production EdTech platform for digital marketing and career-track courses across Bangladesh—featuring an instructor authoring studio, adaptive video playback, localized BDT checkout, and revenue analytics.",
    architectureNote:
      "Engineered dual payment verification supporting Bangladesh's AamarPay (BDT callback verification with Clerk user resolution) alongside Stripe webhooks for instant, reliable course enrollment.",
    highlights: [
      "Built an end-to-end course authoring studio with TipTap/Quill rich-text editing, drag-and-drop chapter reordering, UploadThing file attachments, free-preview gating, and publish workflows.",
      "Integrated Mux video ingestion and adaptive streaming with chapter-level student progress tracking, MySQL full-text course search, category filtering, and Bengali/BDT localization.",
      "Built an instructor revenue and sales analytics dashboard using Recharts alongside server-verified AamarPay and Stripe webhook enrollment flows.",
    ],
    originLabel: "Production LMS · XPONENT",
    technologies: [
      "Next.js (App Router)",
      "React",
      "TypeScript",
      "Prisma ORM",
      "MySQL",
      "Clerk Auth",
      "Mux Video",
      "AamarPay",
      "Stripe",
      "Recharts",
    ],
    image: "/images/prayogik-preview.svg",
    liveUrl: "https://prayogik.com/",
    featured: true,
  },
  {
    id: "learnstratum",
    number: "03",
    title: "LearnStratum",
    category: "AI & Adaptive EdTech",
    filterGroup: "ai",
    subtitle: "Autonomous AI Curriculum Synthesis & Spaced Repetition Engine",
    metrics: ["768-dim pgvector", "SM-2 Spaced Repetition", "Edge SSE Tutor"],
    description:
      "Autonomous learning platform that synthesizes structured masterclasses on any topic while eliminating AI hallucinations by grounding every lesson in real YouTube lectures and official technical documentation.",
    architectureNote:
      "Combines multi-tier Google Gemini fallback, SHA-256 LLM response caching, and 768-dimensional dense embeddings in Supabase pgvector for fast semantic discovery across modules.",
    highlights: [
      "Built grounded multi-modal harvesting via YouTube Data API, Tavily, and Jina Reader to pull vetted lectures and clean Markdown docs instead of hallucinated links.",
      "Implemented the SuperMemo-2 (SM-2) spaced repetition algorithm with 3D flip flashcards, active recall quizzes, and streak tracking.",
      "Delivered an in-lesson streaming AI tutor via Server-Sent Events (SSE), public course sharing/forking, and verifiable cryptographic completion certificates.",
    ],
    originLabel: "Independent Build",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Supabase",
      "PostgreSQL + pgvector",
      "Google Gemini",
      "Tavily",
      "Jina Reader",
    ],
    image: "/images/learnstratum-preview.svg",
    liveUrl: "https://learnstratum.vercel.app",
    githubUrl: "https://github.com/mdriyadmr968/learnstratum",
    featured: true,
  },
  {
    id: "shalik",
    number: "04",
    title: "Shalik",
    category: "Edge AI & Mobile",
    filterGroup: "ai",
    subtitle: "100% Offline On-Device Multimodal Farm Assistant for Bangladesh",
    metrics: ["38ms Int8 Vision", "0.33ms Offline RAG", "2.14 GB RAM Budget"],
    description:
      "Air-gapped Android agricultural assistant built for low-connectivity rural regions—running quantized local language and vision models completely on-device with spoken Bengali voice/TTS support.",
    architectureNote:
      "Achieved 89.2% Top-1 leaf disease classification accuracy at 38ms inference latency alongside 0.33ms SQLite FTS5 BM25 retrieval over official DAE, BRRI, and BARI research, verified by 88 passing Jest unit tests.",
    highlights: [
      "Deployed a quantized Gemma 3n SLM (W4A16 via LiteRT-LM) and EfficientNet-Lite0 Int8 leaf disease vision classifier inside a strict 2.14 GB phone RAM budget.",
      "Built sub-millisecond offline RAG (0.33ms SQLite FTS5 BM25) citing official Bangladeshi agricultural research with rule-based banned pesticide interceptors.",
      "Designed spoken Bengali voice input and TTS guidance tailored for low-literacy farmers, with opportunistic Supabase cloud sync when connectivity returns.",
    ],
    originLabel: "Independent Build",
    technologies: [
      "React Native",
      "TypeScript",
      "LiteRT (TFLite JSI)",
      "Gemma 3n (W4A16)",
      "EfficientNet-Lite0",
      "op-sqlite (FTS5)",
      "VisionCamera",
    ],
    image: "/images/shalik-preview.svg",
    liveUrl: "https://shalik-nine.vercel.app",
    githubUrl: "https://github.com/mdriyadmr968/shalik",
    featured: true,
  },
  {
    id: "thinpay-wallet",
    number: "05",
    title: "ThinPay Wallet",
    category: "FinTech & AI Security",
    filterGroup: "fintech",
    subtitle: "Multi-Chain Self-Custody Vault & AI Transaction Risk Copilot",
    metrics: ["AES-256-GCM Vault", "ERC-4337 Passkeys", "Sub-50ms Cached Audits"],
    description:
      "Full-stack fintech security suite combining client-side cryptographic key custody, biometric WebAuthn passkeys, and Google Gemini pre-flight transaction simulation to prevent blind-signing exploits.",
    architectureNote:
      "Private keys are encrypted client-side via Web Crypto PBKDF2 (100k iterations) + AES-256-GCM and stay strictly in volatile memory during signing, paired with an Express + GraphQL Yoga + Drizzle/Neon backend.",
    highlights: [
      "Implemented 4-tier custody (client-side BIP-39 AES-256-GCM vault, ERC-4337 WebAuthn biometric passkeys with sponsored gas, injected wallets, and 1-click demo mode).",
      "Built Gemini pre-flight transaction risk simulation and smart contract vulnerability auditing (reentrancy, honeypots, hidden fees) with bytecode hash caching in Neon PostgreSQL.",
      "Integrated 0x Protocol swap routing, multi-recipient batch transfers, and 1-click ERC-20 token allowance revocation.",
    ],
    originLabel: "Independent R&D",
    technologies: [
      "Next.js 16",
      "TypeScript",
      "Web Crypto API",
      "WebAuthn / ERC-4337",
      "Express.js",
      "GraphQL Yoga",
      "Drizzle ORM",
      "Neon PostgreSQL",
      "Google Gemini",
    ],
    image: "/images/thinpay-preview.svg",
    liveUrl: "https://thinpay-wallet.vercel.app",
    githubUrl: "https://github.com/mdriyadmr968/thinpay-wallet",
    featured: true,
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "exp-xponent",
    role: "Software Engineer",
    company: "XPONENT InfoSystem (Pvt) Ltd",
    period: "Nov 2024 — Present",
    location: "Chattogram, Bangladesh",
    workMode: "Full-Time",
    type: "work",
    badge: "Current Role",
    summary:
      "Architecting core multi-tenant ERP infrastructure (Oikik ERP), leading full-stack EdTech development (Prayogik LMS), and shipping cross-platform desktop software (Trefle).",
    highlights: [
      "Architected schema-per-tenant multi-tenancy on PostgreSQL 15+ and Prisma (dual master/tenant schemas, 150+ models/tenant) with dynamic connection pooling and Next.js 15 Edge Middleware subdomain routing.",
      "Engineered strict double-entry General Ledger posting gates enforcing debit/credit validation, fiscal period locks, multi-currency realized FX gain/loss settlement, and raw SQL financial reporting.",
      "Built an automated HRMS payroll engine using topological sorting to evaluate salary component dependencies without circular loops, integrating Hikvision biometric terminals (ISAPI) and GPS-geofenced check-ins.",
      "Implemented granular RBAC (70+ permissions, custom roles, GRANT/DENY overrides) and an automated migration runner deploying schema updates safely across 50+ tenant databases.",
      "Led full-stack engineering of Prayogik LMS with Next.js App Router, Prisma, MySQL, Mux adaptive streaming, Clerk auth, and AamarPay/Stripe payment webhooks.",
    ],
    technologies: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Turborepo",
      "PostgreSQL 15+",
      "Prisma",
      "Redis",
      "MySQL",
      "Docker",
    ],
  },
  {
    id: "exp-tale-sde",
    role: "Software Development Engineer",
    company: "Tale Wallet",
    period: "Mar 2023 — Jun 2024",
    location: "Bangalore, India",
    workMode: "100% Remote",
    type: "work",
    badge: "1.5 Yrs Remote",
    summary:
      "Built multi-chain fintech wallet infrastructure, real-time order execution, Redis performance pipelines, and an embeddable partner SDK in a distributed Agile team.",
    highlights: [
      "Built core multi-chain self-custody wallet features (balances, transaction history, portfolio tracking) serving 1,000+ active users.",
      "Engineered limit, stop-loss, and market order trading workflows processing 5,000+ trades/month with real-time price feeds.",
      "Implemented Redis caching and optimized query pipelines, decreasing API load by 45% and improving wallet render latency by 60%.",
      "Co-authored the `tale-wallet-plugin` SDK enabling external web apps to embed wallet connections in under 10 lines of code, adopted by 20+ partner sites.",
    ],
    technologies: [
      "React",
      "Next.js",
      "React Native",
      "TypeScript",
      "Redux Toolkit",
      "Redis",
      "Node.js",
      "Tailwind CSS",
    ],
  },
  {
    id: "edu-bachelor",
    role: "B.Sc. in Computer Science & Engineering",
    company: "Port City International University",
    period: "Jan 2019 — Feb 2023",
    location: "Chattogram, Bangladesh",
    type: "education",
    badge: "CGPA 3.38 / 4.00",
    summary:
      "Completed core computer science curriculum in Data Structures, Algorithms, Relational Databases, Operating Systems, and Software Engineering.",
    highlights: [
      "Bachelor's Thesis: Early Prediction of Chronic Kidney Disease Using Machine Learning & Deep Learning—benchmarked KNN, Random Forest, XGBoost, ANN, and CNN on clinical data, achieving 97.5% test accuracy with Gradient Boosting.",
    ],
    technologies: ["Algorithms", "Relational DBs", "Software Architecture", "Python", "Scikit-learn"],
    link: {
      label: "Read Thesis Abstract",
      url: "https://drive.google.com/file/d/1EatFp9otqLGtoREE1iJnDwTtrgIgXIzc/view?usp=sharing",
    },
  },
  {
    id: "cert-prog-hero",
    role: "Complete Web Development",
    company: "Programming Hero",
    period: "2022",
    location: "Certification",
    type: "education",
    badge: "Top 15% Merit",
    summary:
      "Intensive full-stack JavaScript & TypeScript engineering track covering React, Next.js, Node.js, Express, MongoDB, and Firebase Auth.",
    highlights: [
      "Ranked in the top 15% merit standing across cohort participants while shipping multiple full-stack production projects.",
    ],
    technologies: ["React", "Next.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    link: {
      label: "View Certificate",
      url: "https://drive.google.com/file/d/14XsoDgvomqSCPLRZSRBhdP2LnnM6p1Pj/view?usp=sharing",
    },
  },
];

export const skillCategories: SkillCategory[] = [
  {
    code: "01",
    title: "Architecture & Systems",
    description: "Designing multi-tenant isolation, financial integrity, and extensible platforms.",
    skills: [
      "Multi-Tenant SaaS (Schema-per-Tenant)",
      "Turborepo Monorepo",
      "Plugin & Extension Architecture",
      "Double-Entry General Ledger",
      "Granular RBAC",
      "Dynamic Connection Pooling",
      "Stripe & AamarPay Webhooks",
      "Mux Adaptive Video Streaming",
    ],
  },
  {
    code: "02",
    title: "Frontend & Mobile",
    description: "Accessible, responsive, type-safe interfaces built for daily operational speed.",
    skills: [
      "React 19",
      "Next.js 15 (App Router)",
      "TypeScript",
      "React Native",
      "Tailwind CSS",
      "Radix UI / shadcn",
      "TanStack Table & Virtual",
      "Redux Toolkit",
      "Zustand",
      "Recharts",
      "TipTap",
    ],
  },
  {
    code: "03",
    title: "Backend & Databases",
    description: "Transaction-safe data modeling, caching layers, and clean API contracts.",
    skills: [
      "Node.js",
      "Express.js",
      "PostgreSQL 15+",
      "MySQL",
      "Prisma ORM",
      "Drizzle ORM",
      "Redis (ioredis)",
      "GraphQL",
      "REST APIs",
      "MongoDB",
      "NextAuth & Clerk",
      "Zod",
    ],
  },
  {
    code: "04",
    title: "AI, DevOps & Quality",
    description: "Grounded LLM integrations, automated testing, and reproducible deployments.",
    skills: [
      "Google Gemini API",
      "PostgreSQL pgvector (RAG)",
      "LiteRT / On-Device AI",
      "Docker",
      "GitHub Actions CI/CD",
      "Vitest",
      "Playwright",
      "Jest",
      "Vercel",
      "Electron",
      "Git",
    ],
  },
];
