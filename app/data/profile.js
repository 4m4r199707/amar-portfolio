// Single source of truth for everything on the page.
// Edit this file to update content — no need to touch components.

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const profile = {
  name: "Amar Kumara",
  short: "AK",
  role: "Senior Software Engineer · Platform Lead",
  company: "Tredence",
  location: "Bengaluru, IN",
  timezone: "Asia/Kolkata",
  status: "Building AI agents into enterprise platforms",
  headline: ["Full-stack engineer.", "Platform lead.", "AI builder."],
  intro:
    "I build platforms that survive production, and lately, AI agents that make them smarter. Seven years across MERN, PostgreSQL and Azure, now pointed at RAG, multi-agent systems and LLMOps.",
  links: {
    github: "https://github.com/4m4r199707",
    site: "https://buildwithamar.com",
    linkedin: "https://www.linkedin.com/in/amar-kumara/",
    email: "amarkumara9707@gmail.com",
    // Set to "" to hide the Download CV button.
    resume: `${base}/Amar_Kumara_CV.pdf`,
  },
};

export const stats = [
  { value: "07+", label: "Years shipping full-stack" },
  { value: "95%", label: "API latency cut on PEAQ" },
  { value: "400", label: "Live projects on the platform I lead" },
  { value: "27.5K", label: "Lines of TypeScript, shipped solo" },
];

export const about = [
  "I lead the platform behind PEAQ, Tredence's project-delivery and health-tracking product. My days swing between PostgreSQL query plans, Kubernetes incidents, and designing AI features end to end.",
  "Off the clock I build in public: a production finance app for households, an AI security reviewer for GitHub pull requests, and whatever the next itch is. I like systems that are boring to operate and interesting to build.",
];

export const experience = [
  {
    period: "2022 — Now",
    company: "Tredence",
    role: "Senior Software Engineer / Associate Manager",
    points: [
      "Lead engineering on PEAQ, a delivery-excellence platform tracking ~400 active projects across the org.",
      "Cut API latency by 95% through PostgreSQL stored-procedure rewrites, indexing and EXPLAIN ANALYZE-driven tuning.",
      "Designed a scoped role-based access hierarchy (org → vertical → account → project → practice) enforced across the data layer.",
      "Encrypted sensitive data with AES-256-CBC and built an in-memory secure search so encrypted records can be queried without exposing them to the database.",
      "Made scheduled jobs safe across scaled-out instances with PostgreSQL advisory locks.",
      "Traced intermittent 503s on AKS to six root causes — autoscaler evictions, rogue CronJobs, probe and middleware ordering — and shipped the RCA and fixes.",
      "Architected the PEAQ Teams bot end to end: proactive health cards, role-aware routing and GPT-4o risk summaries on Azure Functions.",
      "Led full-stack development of HealthEM.AI, an AI-driven healthcare platform handling PII/PHI — secured with Key Vault and short-lived SAS tokens, monitored with Application Insights, and taken through POCs with Sanofi and Eli Lilly.",
    ],
    tags: ["Node.js", "React", "PostgreSQL", "Azure", "AKS", "GPT-4o"],
  },
  {
    period: "2019 — 2022",
    company: "Infosys",
    role: "Senior Systems Engineer · Verizon",
    points: [
      "Built responsive UI screens in AngularJS and React for Verizon, a US telecom client.",
      "Developed Java full-stack features on Spring Boot MVC, and built and supported JAX-WS services and JMS messaging for high-volume settlement gateways.",
    ],
    tags: ["AngularJS", "React", "Java", "Spring Boot", "JMS"],
  },
  {
    period: "2018",
    company: "DSU Innovation Lab",
    role: "Research Intern",
    points: [
      "Built a heart-disease prediction model that combines several ML algorithms through a voting system to improve accuracy.",
    ],
    tags: ["Machine Learning", "Python"],
  },
  {
    period: "2015 — 2019",
    company: "DSATM, Bengaluru",
    role: "B.E. Information Science & Engineering",
    points: [],
    tags: [],
  },
];

export const projects = [
  {
    id: "01",
    name: "FinCircle",
    kind: "Personal finance platform",
    status: "LIVE",
    summary:
      "Multi-tenant money app for households: expenses, budgets, net worth, investments and trips shared inside \"circles\", with a Telegram bot and Claude-powered insights. Offline-first via an IndexedDB queue.",
    stack: ["TypeScript", "React", "Express", "PostgreSQL", "Oracle Cloud", "Claude"],
    href: "https://expenses.buildwithamar.com",
  },
  {
    id: "02",
    name: "AI Security Code Reviewer",
    kind: "GitHub PR agent",
    status: "LIVE",
    summary:
      "Reviews pull requests for vulnerabilities by running Claude Sonnet and Haiku in parallel, then merging their findings by vulnerability type and line proximity. CI/CD to an HTTPS Oracle Cloud VM.",
    stack: ["Python", "FastAPI", "asyncio", "Claude", "GitHub Actions"],
    href: "https://buildwithamar.com",
  },
  {
    id: "03",
    name: "PEAQ Teams Bot",
    kind: "Enterprise AI assistant",
    status: "PROD",
    summary:
      "Twice-weekly proactive health cards to project leads, role-aware routing, and GPT-4o risk and action summaries — running in a VNet-integrated Azure Function behind a locked-down cluster.",
    stack: ["Teams SDK", "Azure Functions", "Node.js", "GPT-4o", "PostgreSQL"],
    href: "",
  },
  {
    id: "04",
    name: "Predictive Risk POC",
    kind: "RAG experiment",
    status: "POC",
    summary:
      "Flags at-risk projects early by embedding project history into pgvector and reasoning over similar past cases with a small, cheap model.",
    stack: ["pgvector", "text-embedding-3-small", "gpt-4o-mini"],
    href: "",
  },
  {
    id: "05",
    name: "WiFi Hotspot Radar",
    kind: "Desktop tool",
    status: "TOOL",
    summary:
      "A cross-platform radar that sweeps nearby networks and plots them by signal strength on a live canvas.",
    stack: ["Python", "Canvas"],
    href: "",
  },
];

export const stack = [
  { group: "AI", items: ["Claude API", "OpenAI", "RAG", "pgvector", "Multi-agent", "Embeddings"] },
  { group: "Backend", items: ["Node.js", "Express", "Python", "FastAPI", "PostgreSQL", "MySQL"] },
  { group: "Frontend", items: ["React", "Redux", "Next.js", "TypeScript", "Angular", "HTML / CSS"] },
  { group: "Security", items: ["AES-256-CBC", "RBAC", "JWT", "SSO", "OWASP", "CSRF"] },
  { group: "Cloud", items: ["Azure", "AKS", "Functions", "Key Vault", "Docker", "Oracle Cloud", "GitHub Actions"] },
];

export const offline = [
  { k: "RIDE", v: "Triumph Speed 400", d: "Long rides whenever the weekend allows." },
  { k: "SHOOT", v: "DJI Action 5 Pro · Pocket 3", d: "Travel films and photos from the road." },
  { k: "ROAM", v: "Mountains & islands", d: "Most recently a week across Sri Lanka." },
];
