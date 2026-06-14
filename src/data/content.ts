// Single source of truth for portfolio content — derived from Manan Aggarwal's resume.

export const profile = {
  firstName: "Manan",
  lastName: "Aggarwal",
  role: "Software Engineer",
  company: "Wayfair",
  companyTenure: "Jan 2026 – Jun 2026",
  tagline: "Systems that hold under load — not demos that fall over at launch.",
  motto: "Optimising: Throughput · Not: Hype",
  focus: "Full-Stack + AI Systems",
  focusSub: "React • Node • Spring Boot • PyTorch • GCP",
  location: "New Delhi, India",
  email: "mananagg2004@gmail.com",
  github: "https://github.com/idkmanan",
  githubLabel: "github.com/idkmanan",
  linkedin: "https://linkedin.com/in/manan-agg005",
  linkedinLabel: "linkedin.com/in/manan-agg005",
  phone: "+91 95990 83759",
  available: true,
};

export const heroStats = [
  { value: "<5s", label: "update turnaround", sub: "from 7 days" },
  { value: "10K+", label: "products / batch", sub: "bulk pipeline" },
  { value: "600+", label: "problems solved", sub: "1700+ rated" },
];

export const aboutParagraphs = [
  "Computer Science at NSUT with an AI specialisation — but the part that stuck wasn't the model, it was everything around it. The pipeline that has to not fall over. The validation that catches the bad row before it reaches production. The dashboard that tells you what actually broke and when.",
  "At Wayfair on Global Supplier Tech, the pattern was clear: shipping a feature is the easy half. Making it survive 10,000 products in a single batch, with pre-validation and automated error reporting, is the half that matters. That's the work I went looking for — turning a 7-day manual turnaround into something that finishes in under five seconds.",
  "Outside of work the same instinct shows up: an autonomous video pipeline that runs unattended for 50+ end-to-end jobs, a real-time conferencing platform holding sub-200ms latency across 20+ participants. I care about the seams — concurrency, caching, observability, fault tolerance — because that's where systems actually earn their keep.",
];

export const pillars = [
  {
    title: "Systems Over Features",
    body: "A feature that works in a demo isn't a system. I design for the batch of 10,000, the retry, the partial failure — the conditions that show up after launch, accounted for at design time.",
  },
  {
    title: "Measured, Not Claimed",
    body: "7 days → 5 seconds. 60% less render time. ~40% faster detection. I instrument before I optimise, so every number is something delivered, not projected.",
  },
  {
    title: "Full-Stack to the Metal",
    body: "Comfortable from React on the surface to Spring Boot, queues, and cron orchestration underneath — and into PyTorch when the problem is genuinely a model.",
  },
];

export type Capability = {
  index: string;
  title: string;
  summary: string;
  tags: string[];
};

export const capabilities: Capability[] = [
  {
    index: "01",
    title: "Frontend Engineering",
    summary:
      "Responsive, accessible interfaces with strong cross-browser and mobile compatibility — from component architecture to interaction detail.",
    tags: ["React", "Next.js", "TypeScript", "HTML", "CSS"],
  },
  {
    index: "02",
    title: "Backend & APIs",
    summary:
      "Service design with REST and GraphQL surfaces, entity batching, validation layers, and automated error reporting at scale.",
    tags: ["Node.js", "Express.js", "Spring Boot", "GraphQL", "REST"],
  },
  {
    index: "03",
    title: "Machine Learning & AI",
    summary:
      "Applied ML and LLM systems — from computer-vision pipelines to viral-moment detection and contextual code generation.",
    tags: ["PyTorch", "TensorFlow", "OpenCV", "MediaPipe", "Scikit-learn"],
  },
  {
    index: "04",
    title: "Data & Storage",
    summary:
      "Schema design and query work across relational and document stores, tuned for the access patterns the product actually has.",
    tags: ["PostgreSQL", "MongoDB", "MySQL", "Firestore"],
  },
  {
    index: "05",
    title: "DevOps, Cloud & Observability",
    summary:
      "Containerised delivery, scheduled orchestration, and RUM dashboards that cut issue-detection time — observability as a first-class concern.",
    tags: ["Docker", "Kubernetes", "AWS", "GCP", "Datadog"],
  },
];

export const techChips = [
  "C++", "C", "Python", "Java", "JavaScript", "TypeScript", "SQL",
  "React", "Next.js", "Node.js", "Express.js", "Spring Boot", "GraphQL",
  "PyTorch", "TensorFlow", "NumPy", "Pandas", "Scikit-learn", "OpenCV", "MediaPipe",
  "MongoDB", "MySQL", "PostgreSQL", "Firestore",
  "Docker", "Kubernetes", "AWS", "GCP", "Datadog", "FFmpeg", "Git",
];

export type Project = {
  name: string;
  status: "completed" | "delivery" | "in-progress" | "award";
  statusLabel: string;
  title: string;
  context: string;
  points: string[];
  impact: string;
  tags: string[];
  github?: string;
};

export const projects: Project[] = [
  {
    name: "YtAuto",
    status: "completed",
    statusLabel: "Open Source",
    title: "Autonomous video-to-Shorts generation pipeline",
    context:
      "Converting long-form video into publish-ready YouTube Shorts is hours of manual editing. YtAuto removes the human from the loop entirely.",
    points: [
      "LLM-based viral-moment detection, face-tracked reframing, animated captions and audio normalisation — editing effort cut from 3 hours to under 5 minutes.",
      "Content-hash caching and optimised encoding reduced rendering time by 60%, enabling 50+ fully unattended end-to-end runs with fault-tolerant orchestration.",
      "Scheduled cron jobs detect an active session, process source videos, and upload generated Shorts with zero manual intervention.",
    ],
    impact: "3 hours → under 5 minutes per video · 50+ unattended runs",
    tags: ["Groq", "Faster-Whisper", "FFmpeg", "MediaPipe", "GCP"],
    github: "https://github.com/idkmanan",
  },
  {
    name: "MeetPro",
    status: "completed",
    statusLabel: "Open Source",
    title: "Real-time video conferencing platform",
    context:
      "A conferencing platform built to stay responsive as participants and features pile on, with WebRTC signalling handled end-to-end.",
    points: [
      "Supports 20+ concurrent participants with sub-200ms audio/video latency.",
      "Screen sharing, recording, authentication, real-time chat, session management and full WebRTC signalling.",
    ],
    impact: "20+ concurrent participants · sub-200ms latency",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "WebRTC", "Socket.IO"],
    github: "https://github.com/idkmanan",
  },
  {
    name: "Auto-Comment",
    status: "completed",
    statusLabel: "Shipped · Marketplace",
    title: "VS Code extension for contextual code documentation",
    context:
      "A developer tool that generates contextual documentation inline, backed by a secure cloud inference service.",
    points: [
      "Generates contextual code documentation in under 2 seconds per function.",
      "Secure Azure-hosted backend, published to the VS Code Marketplace, reaching 200+ downloads while maintaining low-latency inference.",
    ],
    impact: "<2s per function · 200+ downloads",
    tags: ["Ollama", "Node.js", "Express.js", "Azure"],
    github: "https://github.com/idkmanan",
  },
];

export type TimelineItem = {
  period: string;
  role: string;
  org: string;
  location?: string;
  points: string[];
  kind: "work" | "edu";
};

export const timeline: TimelineItem[] = [
  {
    period: "Jan 2026 – Jun 2026",
    role: "Software Engineer Intern",
    org: "Wayfair — Global Supplier Tech",
    location: "Bengaluru, India",
    kind: "work",
    points: [
      "Engineered a supplier-product bulk update pipeline (Excel export/import, entity batching, pre-validation, automated error reporting) — turnaround from 7 days to under 5 seconds.",
      "Enabled suppliers to update 10,000+ products in a single batch via scalable workflow automation.",
      "Built Datadog RUM dashboards across 15+ API endpoints, cutting issue-detection time by ~40%.",
      "Shipped a self-service product personalization feature, eliminating manual catalog-team requests across thousands of SKUs.",
    ],
  },
  {
    period: "May 2024 – Jul 2024",
    role: "Full Stack Developer Intern",
    org: "House Technologies",
    location: "Noida, India",
    kind: "work",
    points: [
      "Built responsive web applications in React.js and CSS with strong mobile and cross-browser compatibility.",
      "Integrated frontend with backend REST APIs, collaborating through Git-based Agile workflows.",
    ],
  },
  {
    period: "2023 – 2024",
    role: "Teaching Assistant",
    org: "Coding Blocks",
    location: "Remote",
    kind: "work",
    points: [
      "Mentored students in Data Structures & Algorithms through doubt-solving sessions and assignment reviews.",
      "Helped learners strengthen algorithmic problem-solving and core CS fundamentals.",
    ],
  },
  {
    period: "Aug 2022 – May 2026",
    role: "B.Tech, Computer Science (AI Specialisation)",
    org: "Netaji Subhas University of Technology (NSUT)",
    location: "New Delhi · CGPA 8.19/10",
    kind: "edu",
    points: [
      "Coursework: DSA, Operating Systems, OOP, DBMS, Computer Networks, Machine Learning, Deep Learning, Optimization.",
      "Foundations: Discrete Mathematics, Probability & Random Processes, Linear Algebra.",
    ],
  },
];

export type Achievement = {
  title: string;
  detail: string;
  accent: "ok" | "cyan" | "amber";
};

export const achievements: Achievement[] = [
  {
    title: "JEE Advanced 2022 — AIR 7336",
    detail: "JEE Main 2022 — AIR 3115",
    accent: "amber",
  },
  {
    title: "600+ LeetCode problems",
    detail: "1700+ contest rating",
    accent: "ok",
  },
  {
    title: "Codeforces Pupil",
    detail: "1200+ rating",
    accent: "cyan",
  },
];
