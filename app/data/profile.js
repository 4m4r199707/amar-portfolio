// Single source of truth for everything on the page.
// Edit this file to update content — no need to touch components.

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Feature switches. Turn `ride` on only once /api/ride/health reports configured:true
// (Telegram bot token + chat id saved on the VM) — see CLAUDE.md section 10.
export const features = {
  ride: false,
};

export const profile = {
  name: "Amar Kumara",
  short: "AK",
  role: "Associate Manager · Platform Engineering",
  company: "Tredence",
  location: "Bengaluru, IN",
  timezone: "Asia/Kolkata",
  status: "Building LLM agents into enterprise platforms",
  headline: ["Platform lead.", "Full-stack engineer.", "AI builder."],
  intro:
    "I build production platforms — and, increasingly, the AI layer on top of them. Seven years across Node.js, React, PostgreSQL and Azure, now shipping agents, RAG and LLM features that real teams use every week.",
  links: {
    github: "https://github.com/4m4r199707",
    site: "https://buildwithamar.com",
    linkedin: "https://www.linkedin.com/in/amar-kumara/",
    email: "amarkumara9707@gmail.com",
    // Set to "" to hide the Download CV button.
    resume: "",
  },
};

export const stats = [
  { value: "07+", label: "Years shipping full-stack" },
  { value: "75%", label: "API latency cut on PEAQ" },
  { value: "450+", label: "Active projects on the platform I lead" },
  { value: "69K", label: "Lines of TypeScript in FinCircle, built solo" },
];

export const about = [
  "As Platform Lead at Tredence, I own engineering for PEAQ — the company's internal project-management and delivery-excellence platform. Architecture, backend, security, cloud infrastructure, and now its GenAI capabilities: end to end.",
  "Outside work I ship AI products the same way: a GitHub PR review agent that runs Claude models in parallel, and a 69K-line household finance platform that's live in production. My focus now is AI agents, RAG, evaluation and guardrails — on top of platforms that are secure, observable and actually used.",
];

export const experience = [
  {
    period: "Apr 2025 — Now",
    company: "Tredence",
    logo: { src: `${base}/images/logos/tredence.svg`, h: 26 },
    role: "Associate Manager · Platform Engineering",
    points: [
      "Platform lead for PEAQ (450+ active projects): own architecture, Node.js/Express services, PostgreSQL, the React front end and Azure infrastructure (AKS, Functions, Key Vault).",
      "Cut API latency by 75% (20s to under 5s) through stored-procedure and query optimisation — indexing, function caching and EXPLAIN ANALYZE-driven tuning.",
      "Architected PEAQ IQ, a multi-agent onboarding and risk engine: an orchestrator runs parallel accelerator and risk sub-agents, results are staged CQRS-style so the UI opens instantly, and nothing reaches production data without validation, confidence gates, deterministic scoring and a human's approval.",
      "Built PEAQ Assist in Microsoft Teams as sole engineer: six weekly proactive governance workflows for project leads and delivery heads, role-aware routing and GPT-4o risk and action items — on Azure Functions inside a locked-down VNet.",
      "Designed secure service-to-service tools that let an enterprise LLM orchestrator act on PEAQ's encrypted project data through deterministic, confirm-before-commit actions instead of free-form SQL.",
      "Designed hierarchical RBAC across org, vertical, account, project and practice scopes.",
      "Led the RCA and fix for intermittent 503s on AKS — autoscaler evictions, rogue CronJobs, probe and middleware ordering, secret-sync timing — and hardened scheduled jobs with PostgreSQL advisory locks.",
      "Led client-satisfaction survey automation across 450+ projects: a database-backed dispatch queue that respects strict third-party rate limits, checkpointed retries that resume safely mid-batch, and no personal data leaving the platform.",
    ],
    tags: ["Node.js", "React", "PostgreSQL", "Azure", "AKS", "Databricks", "GPT-4o", "LLM agents"],
  },
  {
    period: "Mar 2022 — Mar 2025",
    company: "Tredence",
    logo: { src: `${base}/images/logos/tredence.svg`, h: 26 },
    role: "Senior Software Development Engineer · HealthEM.AI",
    points: [
      "Full-stack engineer on HealthEM.AI, Tredence's healthcare-AI care-management platform handling PII/PHI at scale.",
      "Built features end to end across React, Node.js and PostgreSQL; encrypted sensitive data with AES-256-CBC and built an in-memory secure search over encrypted records.",
      "Secured Azure Blob access with short-lived SAS tokens and Key Vault; added Application Insights telemetry for server and client monitoring.",
      "Ran POCs with global pharma clients including Sanofi and Eli Lilly. Promoted to Associate Manager in April 2025.",
    ],
    tags: ["React", "Node.js", "PostgreSQL", "Azure", "Key Vault", "App Insights"],
  },
  {
    period: "Nov 2019 — Mar 2022",
    company: "Infosys",
    logo: { src: `${base}/images/logos/infosys.svg`, h: 26 },
    role: "System Engineer → Senior System Engineer · Verizon",
    points: [
      "Built and maintained the Angular application for Verizon's settlements gateway, plus React UI screens.",
      "Java full-stack work on Spring Boot MVC; built and supported JAX-WS services and JMS messaging for high-volume settlements.",
    ],
    tags: ["Angular", "React", "Java", "Spring Boot", "JMS"],
  },
  {
    period: "Jul — Aug 2019",
    company: "Contriver",
    logo: { src: `${base}/images/logos/contriver.png`, h: 26 },
    role: "Course Instructor · Freelance",
    points: ["Taught web development to engineering students."],
    tags: [],
  },
  {
    period: "Jun — Aug 2018",
    company: "Intel",
    logo: { src: `${base}/images/logos/intel.svg`, h: 26 },
    role: "Machine Learning Intern",
    points: [
      "Built heart-disease classification models with scikit-learn — decision trees, SVM and neural networks — and combined them to predict on real-time data.",
    ],
    tags: ["Python", "scikit-learn"],
  },
  {
    period: "Jan — Feb 2018",
    company: "CSSI Global",
    logo: null, // no official logo found; shown as a wordmark
    role: "Web Developer Intern",
    points: [],
    tags: [],
  },
  {
    period: "2015 — 2019",
    company: "DSATM, Bengaluru",
    logo: { src: `${base}/images/logos/dsatm.png`, h: 32 },
    role: "B.E. Information Science & Engineering",
    points: [],
    tags: ["Azure Fundamentals (AZ-900)", "Infosys Certified Agile Developer", "Advanced JavaScript"],
  },
];

export const projects = [
  {
    id: "01",
    arch: "fincircle",
    name: "FinCircle",
    kind: "AI-powered household finance platform",
    status: "LIVE",
    summary:
      "A household's whole financial picture, shared inside a \"circle\": expenses, income, budgets, net worth, investments with live AMFI and Yahoo prices, insurance, cost-splitting and a trip planner with a 3D travel globe. A Claude-powered assistant answers questions and makes changes only after you confirm; cash-flow forecasts run what-if scenarios; bank statements import privately; a Telegram bot handles quick entry. Offline-first, and every AI feature degrades gracefully. 107 commits since July 2026, on a 1 GB free-tier VM with nightly off-site backups.",
    stack: ["TypeScript", "React 19", "Express", "PostgreSQL 16", "Zod", "Claude", "grammy", "Docker", "Nginx"],
    href: "https://expenses.buildwithamar.com",
  },
  {
    id: "02",
    name: "AI Code Reviewer",
    kind: "Multi-agent PR reviewer",
    status: "LIVE",
    summary:
      "Live web sandbox: paste a function or a git diff and three Claude agents review it in parallel — security, code quality and a plain-English explanation — on Node, Express and React. Next module: a GitHub pull-request engine that runs Claude Sonnet and Haiku side by side, merges their findings by vulnerability type and line proximity into high-confidence and needs-review, and posts the verdict back to the PR.",
    stack: ["Node.js", "Express", "React", "Claude", "Python", "FastAPI", "Docker", "Nginx"],
    href: "https://review.buildwithamar.com",
  },
  {
    id: "03",
    arch: "peaq-iq",
    name: "PEAQ IQ",
    kind: "Multi-agent onboarding & risk engine",
    status: "ENTERPRISE",
    summary:
      "When a project lands on PEAQ, an onboarding agent orchestrates parallel accelerator and risk sub-agents, grounded in the project's scope and contract data. Reads are CQRS-style — the UI opens instantly from a staging store refreshed by lock-safe delta jobs or an on-demand re-analysis — and the AI never writes to production tables: every output passes catalog validation, confidence gates and deterministic impact × likelihood scoring, then waits for a human to approve, with provenance and dismissal memory kept.",
    stack: ["Node.js", "PostgreSQL", "LLM agents", "Structured outputs", "Human-in-the-loop", "Azure"],
    href: "",
  },
  {
    id: "04",
    arch: "peaq-assist",
    name: "PEAQ Assist",
    kind: "Enterprise AI assistant & agent tools",
    status: "PROD",
    summary:
      "PEAQ's assistant in Microsoft Teams runs six weekly governance workflows — health check-ins, unassigned-lead detection, soft escalations, red-status alerts and co-lead sync — routes every card by role, and turns project data into GPT-4o risks and action items from an Azure Function inside a firewalled network. It also exposes PEAQ as a secure service-to-service tool provider to an enterprise LLM orchestrator: because key fields are AES-256 encrypted, naive text-to-SQL can't work, so conversational intent resolves to deterministic, confirm-before-commit Adaptive Cards.",
    stack: ["Teams SDK", "Azure Functions", "VNet", "Node.js", "GPT-4o", "PostgreSQL"],
    href: "",
  },
  {
    id: "05",
    name: "Project Risk Monitor",
    kind: "RAG service",
    status: "POC",
    summary:
      "Every time a project is created or updated, a background job embeds it, pulls the three most similar past projects from pgvector, and has an LLM predict delivery risks with root causes grounded in what went wrong before. A live dashboard ranks projects by risk. Deliberately framework-free so every step is explainable.",
    stack: ["Python", "FastAPI", "pgvector", "Gemini 2.5 Flash", "gemini-embedding-001", "Docker"],
    href: "",
  },
];

export const stack = [
  { group: "AI", items: ["Claude API", "OpenAI API", "Gemini API", "AI agents", "RAG", "pgvector", "Structured outputs", "Guardrails & HITL"] },
  { group: "Backend", items: ["Node.js", "Express", "TypeScript", "Python", "FastAPI", "PostgreSQL"] },
  { group: "Frontend", items: ["React", "Redux", "Next.js", "Angular", "HTML / CSS"] },
  { group: "Security", items: ["Entra ID SSO", "RBAC", "JWT", "AES-256-CBC", "Key Vault", "OWASP"] },
  { group: "Cloud", items: ["Azure", "AKS", "Functions", "Docker", "Kubernetes", "Nginx", "Oracle Cloud", "Databricks", "GitHub Actions", "Azure OIDC"] },
];

export const offline = [
  { k: "RIDE", v: "Triumph Speed 400", d: "Long rides whenever the weekend allows." },
  { k: "SHOOT", v: "DJI Action 5 Pro · Pocket 3", d: "Travel films and photos from the road." },
  { k: "ROAM", v: "Mountains & islands", d: "Most recently a week across Sri Lanka." },
];

// Tech logos (white SVGs from Simple Icons, CC0) in public/images/tech/<slug>.svg.
// `icon: null` → shown as a dot-matrix wordmark (OpenAI, Azure and Oracle aren't in Simple Icons).
export const techIcons = {
  "Claude API": "claude",
  "Gemini API": "googlegemini",
  "Node.js": "nodedotjs",
  Express: "express",
  TypeScript: "typescript",
  Python: "python",
  FastAPI: "fastapi",
  PostgreSQL: "postgresql",
  React: "react",
  Redux: "redux",
  "Next.js": "nextdotjs",
  Angular: "angular",
  "HTML / CSS": "html5",
  JWT: "jsonwebtokens",
  OWASP: "owasp",
  Docker: "docker",
  Kubernetes: "kubernetes",
  Nginx: "nginx",
  "GitHub Actions": "githubactions",
};

export const techMarquee = [
  [
    { name: "Claude", icon: "claude" },
    { name: "OpenAI", icon: null },
    { name: "Gemini", icon: "googlegemini" },
    { name: "Node.js", icon: "nodedotjs" },
    { name: "Express", icon: "express" },
    { name: "TypeScript", icon: "typescript" },
    { name: "Python", icon: "python" },
    { name: "FastAPI", icon: "fastapi" },
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "React", icon: "react" },
  ],
  [
    { name: "Redux", icon: "redux" },
    { name: "Next.js", icon: "nextdotjs" },
    { name: "Angular", icon: "angular" },
    { name: "HTML5", icon: "html5" },
    { name: "CSS", icon: "css" },
    { name: "JWT", icon: "jsonwebtokens" },
    { name: "OWASP", icon: "owasp" },
    { name: "Azure", icon: null },
    { name: "Docker", icon: "docker" },
    { name: "Kubernetes", icon: "kubernetes" },
    { name: "Nginx", icon: "nginx" },
    { name: "Oracle Cloud", icon: null },
    { name: "GitHub Actions", icon: "githubactions" },
  ],
];

export const techIconSrc = (slug) => `${base}/images/tech/${slug}.svg`;

// Production apps shown in "[00] Live now" — each card pings its URL from the visitor's
// browser and shows real response time. Only list things that are actually deployed.
export const liveApps = [
  {
    name: "FinCircle",
    url: "https://expenses.buildwithamar.com",
    what: "AI-powered household finance platform",
    detail:
      "Shared money for a household circle: budgets, net worth, investments with live prices, trip planning, a Claude-powered assistant and a Telegram bot.",
    access: "Private — sign-in required",
    stack: ["React 19", "Express", "PostgreSQL 16", "Claude", "Telegram"],
  },
  {
    name: "AI Code Reviewer",
    url: "https://review.buildwithamar.com",
    what: "Multi-agent code review",
    detail:
      "Paste a function or a git diff; three Claude agents review it in parallel for security, code quality and a plain-English explanation.",
    access: "Open — try it",
    stack: ["Node.js", "Express", "React", "Claude"],
  },
];

// Recognitions at Tredence (from Amar's Recognitions record + Dec 2026 award he added).
export const recognitions = [
  { title: "VP Group Excellence Award", detail: "Eli Lilly — GenAI", when: "Jan 2025" },
  { title: "Pat on the Back ×5", detail: "Tredence recognition award", when: "Apr 2023 · Feb 2024 · Jun 2024 · Sep 2025 · Dec 2026" },
  { title: "Hackfest", detail: "Tredence internal hackathon", when: "2024" },
];

// Architecture diagrams behind "View architecture" on project cards (projects[].arch).
// FinCircle: from the Expense Tracker repo's docs/TECHNICAL_OVERVIEW.md.
// PEAQ: PATTERN LEVEL ONLY (see CLAUDE.md 7b) — no internal system/table names, no
// specific security controls.
// stages run left → right (top → bottom on phones); `hot` nodes get the red accent.
export const architectures = {
  fincircle: {
    title: "FinCircle",
    sub: "One 1 GB Oracle Cloud VM · Docker Compose · nightly off-site backups",
    stages: [
      {
        label: "Clients",
        nodes: [
          { t: "Web app", s: "React 19 SPA · offline-first (IndexedDB)" },
          { t: "Telegram", s: "Quick entry · reaches the bot via Telegram's API, not Nginx" },
        ],
      },
      {
        label: "Edge",
        nodes: [{ t: "Nginx", s: "Only public entrypoint · TLS · static SPA + /api proxy", hot: true }],
      },
      {
        label: "Services · localhost only",
        nodes: [
          { t: "API", s: "Express + Zod · auth, roles, AI quota" },
          { t: "Telegram bot", s: "grammy · long-polls Telegram, no inbound port" },
        ],
      },
      {
        label: "Data & AI",
        nodes: [
          { t: "PostgreSQL 16", s: "localhost only · migrations ledger" },
          { t: "Claude Haiku", s: "Aggregates only · on explicit tap", hot: true },
          { t: "Price feeds", s: "AMFI NAV · Yahoo Finance" },
        ],
      },
    ],
    pipeline: "git push → path-filtered CI jobs → SPA built in runner, rsynced as static files → API / bot containers rebuilt → migrations run",
    tradeoffs: [
      {
        h: "Offline-first without background sync",
        d: "Every expense gets a client-generated UUID and is saved as an idempotent upsert, so a retried sync can never duplicate. Sync runs on open, focus and reconnect — iOS Safari has no Background Sync, and that trade-off was taken knowingly.",
      },
      {
        h: "AI that can't surprise you",
        d: "The model is never called on page load — every insight is an explicit tap. Only aggregated numbers leave the server, quota is spent only after a successful call, and every AI feature falls back to a manual path if the key is missing.",
      },
      {
        h: "Built for a 1 GB box",
        d: "Only Nginx faces the internet; the SPA is built in CI and served as plain files, so the VM never runs Node for the frontend. Deploy jobs are path-filtered and serialised — two parallel builds once starved the single core.",
      },
    ],
  },

  "peaq-iq": {
    title: "PEAQ IQ",
    sub: "Multi-agent onboarding & risk engine · enterprise, pattern-level view",
    stages: [
      {
        label: "Triggers",
        nodes: [
          { t: "Project created / updated" },
          { t: "Delta job", s: "Scheduled · lock-safe across instances" },
          { t: "Re-analyse", s: "On demand" },
        ],
      },
      {
        label: "Orchestrate",
        nodes: [{ t: "Onboarding agent", s: "Plans the run, fans out", hot: true }],
      },
      {
        label: "Sub-agents · parallel",
        nodes: [
          { t: "Accelerator agent", s: "Matches reusable accelerators" },
          { t: "Risk agent", s: "Delivery risks & root causes" },
          { t: "Grounding", s: "Project scope + synced contract data" },
        ],
      },
      {
        label: "Guardrails",
        nodes: [
          { t: "Catalog validation", s: "Only known items survive" },
          { t: "Confidence gate", s: "Threshold set in config" },
          { t: "Deterministic scoring", s: "Impact × likelihood", hot: true },
        ],
      },
      {
        label: "Read model → human",
        nodes: [
          { t: "Staging store", s: "UI opens instantly — no LLM wait" },
          { t: "Human review", s: "Approve or dismiss", hot: true },
          { t: "Production records", s: "With AI provenance" },
        ],
      },
    ],
    pipeline: "AI proposes → guardrails filter → staging holds → a person approves → only then does it touch production data",
    tradeoffs: [
      {
        h: "Precompute, don't prompt on open",
        d: "Reads and writes are split CQRS-style: the drawer reads a staging store, so opening it costs zero LLM latency. The price is freshness, paid back with delta jobs and an on-demand re-analysis.",
      },
      {
        h: "AI proposes, people commit",
        d: "The agents never write to production tables. Everything waits for a human, approved items carry provenance, and dismissals are remembered so the same suggestion doesn't come back.",
      },
      {
        h: "Deterministic where it matters",
        d: "The model extracts and suggests; risk severity comes from a fixed impact × likelihood formula, and thresholds live in configuration — consistent, explainable, and tunable without a redeploy.",
      },
    ],
  },

  "peaq-assist": {
    title: "PEAQ Assist",
    sub: "Teams assistant & agent tools · enterprise, pattern-level view",
    stages: [
      {
        label: "Triggers",
        nodes: [
          { t: "Six weekly schedules", s: "Check-ins, escalations, red alerts" },
          { t: "Enterprise LLM orchestrator", s: "A user asks in conversation" },
        ],
      },
      {
        label: "Secure boundary",
        nodes: [
          { t: "Azure Function", s: "Inside a locked-down VNet", hot: true },
          { t: "Service-to-service tools", s: "Narrow, typed, permission-checked" },
        ],
      },
      {
        label: "PEAQ core",
        nodes: [
          { t: "PEAQ services", s: "Node.js · PostgreSQL" },
          { t: "Encrypted fields", s: "AES-256 at rest" },
          { t: "GPT-4o", s: "Risks & action items" },
        ],
      },
      {
        label: "Delivery",
        nodes: [
          { t: "Teams Adaptive Cards", s: "Routed by role" },
          { t: "Confirm before commit", s: "The card does the write", hot: true },
        ],
      },
    ],
    pipeline: "schedule or conversation → secure boundary → PEAQ data (decrypted server-side) → role-routed card → user confirms → write",
    tradeoffs: [
      {
        h: "Tools, not text-to-SQL",
        d: "Key fields are AES-256 encrypted, so SQL generated by a model would be both useless and risky. The orchestrator gets narrow, typed tools that return permission-filtered results instead.",
      },
      {
        h: "Conversation proposes, a card commits",
        d: "Free-form intent is resolved into a deterministic Adaptive Card that the user confirms. The language model never performs a write on its own.",
      },
      {
        h: "Proactive beats on-demand",
        d: "Six scheduled workflows bring the right card to the right role — leads and delivery heads — instead of waiting for someone to remember to check, all from inside a firewalled network.",
      },
    ],
  },
};
