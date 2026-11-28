// ---------------------------------------------------------------------------
// Every word on the site comes from this one file. Edit here, nothing else.
// ---------------------------------------------------------------------------

export type SkillGroup = {
  label: string;
  tone: "violet" | "amber" | "cyan" | "pink" | "green";
  items: string[];
};

export type Experience = {
  title: string;
  org: string;
  period: string;
  bullets: string[];
};

export type Project = {
  name: string;
  stack: string[];
  description: string;
  repo?: string;
  live?: string;
};

// Set at build time for GitHub Pages project sites (e.g. "/Portfolio").
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const site = {
  name: "Lokesh Nilesh Bhavsar",
  alias: "mildfriend",
  role: "Cybersecurity Researcher & Full-Stack Developer",
  tagline: "Breaking systems to build them better.",
  location: "Jammu & Kashmir, India",
  education: "B.Tech CSE (Cyber Security) '30 · Central University of Jammu",
  email: "mildfriend3@gmail.com",
  github: "https://github.com/mildfriend3-blip",
  // Hero portrait (square works best) and the full-bleed backdrop behind it.
  avatar: `${basePath}/portrait.jpg`,
  backdrop: `${basePath}/backdrop.jpg`,

  about: {
    heading: "whoami",
    lines: [
      "I build secure, scalable systems and then try to break them. Most of my work sits where security meets product: zero-trust gateways, prompt-injection defence for LLM agents, privacy-preserving AI and government-grade digital evidence chains.",
      "Currently learning CompTIA Security+, KQL & SOC triage, advanced web pentesting and GRC. I ship at hackathons and keep the code open.",
    ],
    facts: [
      { k: "Focus", v: "Cybersecurity · AI · Full-Stack" },
      { k: "University", v: "Central University of Jammu" },
      { k: "Learning", v: "Security+ · SOC Triage · GRC" },
      { k: "Fun fact", v: "Can spend hours hunting a subtle misconfiguration" },
    ],
  },

  // Add internships / roles / awards here. Keep newest first.
  // Example shape:
  // { title: "Security Intern", org: "Company Name", period: "May 2026 – Present",
  //   bullets: ["What you built", "Impact with a number"] },
  experience: [
    {
      title: "Independent Security & Full-Stack Engineering",
      org: "Self-directed · Open source",
      period: "2026 – Present",
      bullets: [
        "Built a distributed zero-trust access gateway in Go with JWT + device binding, Redis revocation, OPA policy decisions and an async audit pipeline (4th-year capstone).",
        "Built an evaluation-and-defence framework that measures prompt-injection attack success rate and legitimate utility across four defence layers for tool-using LLM agents.",
        "Shipped a privacy firewall for AI: on-device redaction with Gemini Nano, cloud reasoning over sanitised text, names restored locally.",
        "Built a digital forensic evidence chain and remote scene supervision system aligned to BNSS §176(3) and BSA §63.",
      ],
    },
    {
      title: "Hackathon Builder",
      org: "NHAI Hackathon 7.0 · CTF platforms",
      period: "2026",
      bullets: [
        "Built an offline facial recognition and liveness-detection engine for NHAI Hackathon 7.0.",
        "Built a full-stack Capture The Flag competition platform for the Central University of Jammu CyberOps CTF.",
      ],
    },
    {
      title: "B.Tech CSE (Cyber Security)",
      org: "Central University of Jammu",
      period: "'30",
      bullets: [
        "Coursework across systems, networks, applied cryptography and secure software engineering.",
        "Learning in public: every project below is on GitHub with its own README and CI.",
      ],
    },
  ] as Experience[],

  skills: [
    {
      label: "Languages",
      tone: "violet",
      items: ["Python", "TypeScript", "JavaScript", "Go", "Kotlin", "SQL"],
    },
    {
      label: "Frontend",
      tone: "pink",
      items: ["React", "TypeScript", "HTML5", "CSS3", "Vite", "Responsive UI"],
    },
    {
      label: "Backend & Data",
      tone: "amber",
      items: ["Node.js", "FastAPI", "PostgreSQL", "Supabase", "MongoDB", "Docker"],
    },
    {
      label: "Security",
      tone: "cyan",
      items: ["Kali Linux", "Burp Suite", "Nmap", "SQLMap", "KQL", "JWT & OPA"],
    },
    {
      label: "AI & Systems",
      tone: "green",
      items: ["Google Gemini AI", "On-device AI", "LLM agent security", "Prompt-injection defence"],
    },
  ] as SkillGroup[],

  // Update these whenever they stop being true.
  stats: [
    { value: "17", label: "Public Repositories" },
    { value: "6", label: "Languages Shipped" },
    { value: "5", label: "Featured Builds" },
    { value: "4", label: "Security Domains" },
  ],

  projects: [
    {
      name: "ztag-gateway",
      stack: ["Go", "Redis", "OPA", "JWT"],
      description:
        "Distributed zero-trust access gateway: Go data-plane proxy with JWT and device binding, Redis revocation, sliding-window rate limiting, OPA policy decisions and an async audit pipeline. 4th-year capstone.",
      repo: "https://github.com/mildfriend3-blip/ztag-gateway",
      live: "https://mildfriend3-blip.github.io/ztag-gateway/",
    },
    {
      name: "aegis",
      stack: ["Python", "LLM Security", "Evaluation"],
      description:
        "Evaluation-and-defence framework for prompt-injection attacks on tool-using LLM agents. Measures attack success rate and legitimate utility across four defence layers.",
      repo: "https://github.com/mildfriend3-blip/aegis",
    },
    {
      name: "redactthenask",
      stack: ["JavaScript", "Firebase AI Logic", "Gemini Nano"],
      description:
        "Ask anything about a sensitive document, leak nothing. A privacy firewall for AI: on-device redaction, cloud reasoning over sanitised text, names restored locally.",
      repo: "https://github.com/mildfriend3-blip/redactthenask",
    },
    {
      name: "Pramaan",
      stack: ["JavaScript", "Digital Forensics"],
      description:
        "National digital forensic evidence chain and remote scene supervision system built around BNSS §176(3) and BSA §63 requirements.",
      repo: "https://github.com/mildfriend3-blip/Pramaan",
    },
    {
      name: "cuj-ctf-arena",
      stack: ["TypeScript", "Full-Stack"],
      description:
        "Full-stack Capture The Flag competition platform built for the Central University of Jammu CyberOps CTF 2026.",
      repo: "https://github.com/mildfriend3-blip/cuj-ctf-arena",
    },
    {
      name: "tatkal-companion",
      stack: ["Python", "Automation"],
      description:
        "Local tatkal booking co-pilot for Indian Railways: window timings, reminder plan, readiness checklist, second-by-second pacing and PNR tracking. No IRCTC automation.",
      repo: "https://github.com/mildfriend3-blip/tatkal-companion",
    },
  ] as Project[],

  contact: {
    heading: "Let's build something secure together.",
    sub: "Open to security engineering, full-stack and AI collaborations, internships and open-source contributions.",
  },

  // Shown as a tiny line in the footer. Bump it on every real change.
  build: "v1.0 · 2026-11-28",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
