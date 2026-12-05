export interface ProjectMedia {
  /** Use "video" for muted looping .mp4/.webm captures or "image" for screenshots. */
  type: "video" | "image";
  /** Place files inside `public/media/` and set e.g. "/media/repomind-nexus.mp4". Keep null for labeled placeholder. */
  src: string | null;
  /** Optional poster image shown before video loads. */
  poster?: string;
  alt: string;
  /** Label displayed in the placeholder frame until real media is added. */
  placeholderTitle: string;
  placeholderHint: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  category: "ai" | "product";
  summary: string;
  tags: string[];
  liveUrl: string | null;
  githubUrl: string | null;
  media: ProjectMedia;
  writeup: {
    problem: string;
    built: string;
    challenge: string;
  };
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location?: string;
  bullets: string[];
}

export interface AchievementItem {
  title: string;
  detail: string;
  tag: string;
}

export interface ToolCategory {
  category: string;
  items: string[];
}

export interface HeroHighlight {
  value: string;
  label: string;
}

export interface PortfolioData {
  profile: {
    name: string;
    status: string;
    headlineIntro: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    email: string;
    phone: string;
    githubHandle: string;
    githubUrl: string;
    linkedinUrl: string;
    leetcodeUrl: string;
    codechefUrl: string;
    resumeUrl: string;
    highlights: HeroHighlight[];
    portrait: {
      /** Set to "/images/portrait.jpg" once you add a photo to `public/images/`. */
      src: string | null;
      alt: string;
      caption: string;
    };
  };
  navigation: {
    label: string;
    href: string;
  }[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  education: {
    degree: string;
    institution: string;
    university: string;
    location: string;
    period: string;
    cgpa: string;
    coursework: string[];
  };
  achievements: AchievementItem[];
  certifications: {
    title: string;
    url: string;
  }[];
  about: {
    heading: string;
    paragraphs: string[];
    tools: ToolCategory[];
  };
  contact: {
    heading: string;
    invitation: string;
  };
  footer: {
    copyrightName: string;
    builtWith: string;
  };
}

export const portfolioData: PortfolioData = {
  profile: {
    name: "Daksh Dhok",
    status: "Pune, India · Computer Engineering",
    headlineIntro:
      "I build full-stack web applications and practical AI tools—from Django/FastAPI backends and React interfaces to grounded RAG and ReAct agent pipelines.",
    primaryCtaLabel: "View Projects",
    primaryCtaHref: "#work",
    email: "dakshdhok18@gmail.com",
    phone: "+91 7038007517",
    githubHandle: "github.com/DakshD18",
    githubUrl: "https://github.com/DakshD18",
    linkedinUrl: "https://linkedin.com/in/dakshdhok-36805732b",
    leetcodeUrl: "https://leetcode.com/u/XSxTaD5ETN/",
    codechefUrl: "https://www.codechef.com/users/daksh_d18",
    resumeUrl: "/resume.pdf",
    highlights: [
      { value: "Full-Stack", label: "React · Django · FastAPI" },
      { value: "250+", label: "LeetCode & CodeChef" },
      { value: "AI Systems", label: "RAG · ReAct · XGBoost" },
    ],
    portrait: {
      src: null,
      alt: "Portrait of Daksh Dhok",
      caption: "Daksh Dhok · Pune",
    },
  },
  navigation: [
    { label: "Arsenal", href: "#experience" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#work" },
    { label: "Connect", href: "#contact" },
  ],
  projects: [
    {
      id: "repomind-nexus",
      title: "RepoMind Nexus",
      year: "2026",
      category: "ai",
      summary:
        "Agentic AI developer platform to understand codebases, investigate bugs, and preview what could break before changing code.",
      tags: [
        "Django REST",
        "React + TS",
        "Gemini ReAct",
        "pgvector RAG",
        "Tree-sitter",
      ],
      liveUrl: null,
      githubUrl: "https://github.com/DakshD18/RepoMind_Nexus",
      media: {
        type: "video",
        src: null,
        alt: "RepoMind Nexus interface showing dependency tracking, codebase chat, and cited references",
        placeholderTitle: "RepoMind Nexus · Demo Capture",
        placeholderHint:
          "Drop screenshot or .mp4/.webm at public/media/repomind-nexus.mp4",
      },
      writeup: {
        problem:
          "Navigating unfamiliar codebases to trace bugs or estimate the blast radius of a refactor takes hours of manual file jumping.",
        built:
          "Built codebase chat, dependency tracking, and health metrics using Tree-sitter AST parsing, PostgreSQL + pgvector hybrid RAG, and Gemini ReAct agents with function calling.",
        challenge:
          "Grounded agent responses in exact file symbols and line references by resolving AST call graphs and reranking retrieved chunks before passing context to Gemini.",
      },
    },
    {
      id: "medi-stock-ai",
      title: "Medi-Stock AI",
      year: "2026",
      category: "ai",
      summary:
        "Full-stack pharmaceutical inventory management system with an XGBoost model that predicts dead stock and flags slow-moving medicine.",
      tags: ["FastAPI", "XGBoost", "Python", "React"],
      liveUrl: null,
      githubUrl: "https://github.com/DakshD18/medi_stock_ai",
      media: {
        type: "video",
        src: null,
        alt: "Medi-Stock AI inventory dashboard showing dead-stock predictions and slow-moving medicine alerts",
        placeholderTitle: "Medi-Stock AI · Demo Capture",
        placeholderHint:
          "Drop screenshot or .mp4/.webm at public/media/medi-stock-ai.mp4",
      },
      writeup: {
        problem:
          "Pharmacies tie up working capital in slow-moving medicine batches that expire on shelves while essentials face stockouts.",
        built:
          "Developed a FastAPI backend and responsive React frontend integrated with an XGBoost prediction pipeline that scores inventory velocity and flags likely dead stock.",
        challenge:
          "Prevented occasional bulk orders from masking stagnant medicine batches by engineering rolling turnover features alongside batch expiry windows.",
      },
    },
    {
      id: "chandrarang-nursery",
      title: "Chandrarang Nursery Platform",
      year: "2026",
      category: "product",
      summary:
        "End-to-end web and mobile application designed and delivered during a 3-month OJT for Chandrarang Group's commercial nursery.",
      tags: ["React Native", "React", "REST API", "PostgreSQL"],
      liveUrl: null,
      githubUrl: "https://github.com/DakshD18/chandrarang-nursery",
      media: {
        type: "image",
        src: null,
        alt: "Chandrarang Nursery Platform web dashboard and mobile inventory screen",
        placeholderTitle: "Chandrarang Nursery Platform · Product Capture",
        placeholderHint:
          "Drop screenshot or .mp4/.webm at public/media/chandrarang-nursery.png",
      },
      writeup: {
        problem:
          "Nursery staff tracked plant batches, daily stock counts, and wholesale dispatches across paper registers and disconnected spreadsheets.",
        built:
          "Designed, developed, and completed a unified backend API paired with a web management dashboard and a mobile app for on-site nursery operations.",
        challenge:
          "Kept mobile stock updates reliable across patchy greenhouse connectivity by queueing edits locally and syncing cleanly once back online.",
      },
    },
    {
      id: "rideshare-campus",
      title: "RideShareCampus",
      year: "2025",
      category: "product",
      summary:
        "Campus-only ride-sharing platform with college email verification, OTP ride confirmation, and live location sharing.",
      tags: ["React", "Django", "Firebase", "Maps JS API"],
      liveUrl: null,
      githubUrl: "https://github.com/DakshD18/ride_share_campus",
      media: {
        type: "image",
        src: null,
        alt: "RideShareCampus map view with OTP ride confirmation and live location sharing",
        placeholderTitle: "RideShareCampus · Product Capture",
        placeholderHint:
          "Drop screenshot or .mp4/.webm at public/media/rideshare-campus.png",
      },
      writeup: {
        problem:
          "Daily student commuters lack a trusted, campus-verified way to split rides without relying on unverified public group chats.",
        built:
          "Built a Django and React platform enforcing college email verification, OTP-based ride handshakes, and passenger-controlled live location sharing via the Maps JavaScript API.",
        challenge:
          "Protected rider privacy by scoping real-time Firebase location broadcasts strictly to verified ride sessions that expire automatically on trip completion.",
      },
    },
    {
      id: "sahelicircle",
      title: "SaheliCircle",
      year: "2025",
      category: "product",
      summary:
        "Anonymous support and community web app designed for women in small towns and rural India.",
      tags: ["React", "Node.js", "MongoDB", "Express"],
      liveUrl: null,
      githubUrl: "https://github.com/DakshD18/sahelicircle",
      media: {
        type: "image",
        src: null,
        alt: "SaheliCircle topic threads and anonymous discussion feed",
        placeholderTitle: "SaheliCircle · Product Capture",
        placeholderHint:
          "Drop screenshot or .mp4/.webm at public/media/sahelicircle.png",
      },
      writeup: {
        problem:
          "Women in smaller towns often lack private, low-friction spaces online to ask questions about health, work, and daily life without exposing their identity.",
        built:
          "Created pseudonymous topic rooms with straightforward moderation workflows and lightweight page payloads suited for slower mobile connections.",
        challenge:
          "Balanced anonymity with spam and abuse prevention using session-scoped pseudonyms and rate-limited reporting instead of invasive phone or email sign-up walls.",
      },
    },
  ],
  experience: [
    {
      period: "Sept 2026 – Nov 2026",
      role: "On-the-Job Trainee",
      organization: "Chandrarang Group",
      location: "Hybrid",
      bullets: [
        "Designed, developed, and completed an end-to-end web and mobile application for the company's commercial nursery operations.",
      ],
    },
    {
      period: "Aug 2025 – Sept 2026",
      role: "Executive",
      organization: "Google Developers Group On Campus, PCCOER",
      bullets: [
        "Coordinated technical developer sessions and Google Cloud Study Jam initiatives for student cohorts.",
      ],
    },
    {
      period: "Sept 2024 – Oct 2025",
      role: "Event-Management Head",
      organization: "FESA (First Year Engineering Student Association), PCCOER",
      bullets: [
        "Planned and executed technical and student community events for incoming engineering batches.",
      ],
    },
  ],
  education: {
    degree: "B.E., Computer Engineering",
    institution: "Pimpri Chinchwad College of Engineering and Research (PCCOER)",
    university: "Savitribai Phule Pune University",
    location: "Pune, Maharashtra",
    period: "Sept 2024 – 2028",
    cgpa: "8.80 / 10",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Computer Networks",
      "Operating Systems",
      "Database Management Systems",
      "Discrete Mathematics",
    ],
  },
  achievements: [
    {
      title: "Competitive Programming",
      detail: "Solved 150+ LeetCode and 100+ CodeChef problems",
      tag: "250+ Solved",
    },
    {
      title: "HackWise — IEEE at IIM Indore",
      detail: "National Finalists competing across collegiate engineering teams",
      tag: "National Finalist",
    },
    {
      title: "LLM Prompt Battle — Technovate '26",
      detail: "Awarded Third Prize for structured prompt and agent design",
      tag: "3rd Prize",
    },
    {
      title: "Google Cloud Study Jam",
      detail: "Completed 11 Google Cloud skill badges and certificates",
      tag: "11 Certificates",
    },
    {
      title: "Deep Learning RL Agents",
      detail:
        "Built Deep Q-Learning, A3C, PPO, and SAC agents for PacMan, Lunar Lander, and Kung Fu",
      tag: "Reinforcement Learning",
    },
  ],
  certifications: [
    {
      title: "Udemy: The Complete Full-Stack Web Development Bootcamp",
      url: "https://www.udemy.com/certificate/UC-7405eabd-24f1-479a-9eea-326e9899ff6d/",
    },
    {
      title: "Udemy: AI — Agentic AI, Gen AI, Prompt Engineering & RL",
      url: "https://www.udemy.com/certificate/UC-80881dbd-473f-4995-b054-2329d395cee5/",
    },
  ],
  about: {
    heading: "Technical Stack",
    paragraphs: [
      "Currently pursuing a B.E. in Computer Engineering at PCCOER (8.80 CGPA), splitting time between backend systems, agentic AI workflows using Hybrid RAG and function calling, and competitive programming.",
    ],
    tools: [
      {
        category: "Languages",
        items: ["C++", "Python", "Java", "JavaScript", "TypeScript"],
      },
      {
        category: "AI & Machine Learning",
        items: [
          "Agentic AI & ReAct Agents",
          "Gemini Function Calling",
          "Hybrid RAG & Reranking",
          "SentenceTransformers",
          "XGBoost",
          "TensorFlow & CNN",
          "RL (DQN, A3C, PPO, SAC)",
        ],
      },
      {
        category: "Web & Frameworks",
        items: [
          "React",
          "React Native",
          "Node.js & Express",
          "Django & DRF",
          "FastAPI",
          "REST APIs",
        ],
      },
      {
        category: "Databases & Tools",
        items: [
          "PostgreSQL & pgvector",
          "MySQL",
          "MongoDB",
          "Firestore",
          "Git",
          "Postman",
          "Figma",
        ],
      },
    ],
  },
  contact: {
    heading: "Get in Touch",
    invitation:
      "Open to software engineering internships, AI tooling projects, and freelance full-stack builds.",
  },
  footer: {
    copyrightName: "Daksh Dhok",
    builtWith: "Next.js · Tailwind CSS · Motion",
  },
};
