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
    status: "Pune, India · AI & Full-Stack Developer",
    headlineIntro:
      "I build full-stack web apps and agentic AI systems—from FastAPI and Django backends with React interfaces to LangGraph workflows and RAG pipelines.",
    primaryCtaLabel: "View Arsenal",
    primaryCtaHref: "#experience",
    email: "dakshdhok18@gmail.com",
    phone: "+91 7038007517",
    githubHandle: "github.com/DakshD18",
    githubUrl: "https://github.com/DakshD18",
    linkedinUrl: "https://linkedin.com/in/dakshdhok-36805732b",
    leetcodeUrl: "https://leetcode.com/u/XSxTaD5ETN/",
    codechefUrl: "https://www.codechef.com/users/daksh_d18",
    resumeUrl: "/resume.pdf",
    highlights: [
      { value: "250+", label: "LeetCode & CodeChef" },
      { value: "Full-Stack", label: "FastAPI · Django · React" },
      { value: "AI Systems", label: "LangGraph · RAG · DeepEval" },
    ],
    portrait: {
      src: null,
      alt: "Portrait of Daksh Dhok",
      caption: "Daksh Dhok · Pune",
    },
  },
  navigation: [
    { label: "Home", href: "#top" },
    { label: "Projects", href: "#work" },
    { label: "Arsenal", href: "#experience" },
    { label: "About", href: "#about" },
    { label: "Connect", href: "#contact" },
  ],
  projects: [
    {
      id: "repomind-nexus",
      title: "RepoMind Nexus",
      year: "2026",
      category: "ai",
      summary:
        "Agentic AI platform for codebase understanding and automated PR review using Hybrid RAG, Tree-sitter AST parsing, and a 3-agent LangGraph pipeline.",
      tags: [
        "Django",
        "React + TS",
        "LangGraph",
        "Celery + Redis",
        "DeepEval",
      ],
      liveUrl: null,
      githubUrl: "https://github.com/DakshD18/RepoMind_Nexus",
      media: {
        type: "video",
        src: null,
        alt: "RepoMind Nexus interface showing Hybrid RAG, Tree-sitter AST parsing, and 3-agent PR review",
        placeholderTitle: "RepoMind Nexus · Demo Capture",
        placeholderHint:
          "Drop screenshot or .mp4/.webm at public/media/repomind-nexus.mp4",
      },
      writeup: {
        problem:
          "Reviewing pull requests and tracing unfamiliar codebases takes manual file jumping and misses hidden dependency breaks.",
        built:
          "Combined pgvector Hybrid RAG, Tree-sitter AST parsing, a Gemini ReAct loop, and a 3-agent LangGraph + LangChain PR review pipeline backed by Celery and Redis.",
        challenge:
          "Validated on a 22-case DeepEval benchmark—reaching 100% citation validity (64/64), 1.00 tool correctness, ~50 ms p50 semantic cache hits, and 7.26 s median PR audit latency.",
      },
    },
    {
      id: "medi-stock-ai",
      title: "Medi-Stock AI",
      year: "2026",
      category: "ai",
      summary:
        "Full-stack inventory management system powered by an XGBoost dead-stock model flagging at-risk medicines up to 30 days before expiry.",
      tags: ["FastAPI", "XGBoost", "Python", "React"],
      liveUrl: null,
      githubUrl: "https://github.com/DakshD18/medi_stock_ai",
      media: {
        type: "video",
        src: null,
        alt: "Medi-Stock AI inventory dashboard showing dead-stock predictions and expiry alerts",
        placeholderTitle: "Medi-Stock AI · Demo Capture",
        placeholderHint:
          "Drop screenshot or .mp4/.webm at public/media/medi-stock-ai.mp4",
      },
      writeup: {
        problem:
          "Pharmacies lose money when slow-moving medicine stock expires unsold while fast-moving essentials run low.",
        built:
          "Built a FastAPI backend and responsive React frontend powered by an XGBoost model that forecasts slow-moving stock and triggers early expiry alerts.",
        challenge:
          "Achieved 91.5% accuracy and 89.2% recall across 5,000 records, flagging at-risk inventory up to 30 days before expiry.",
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
      title: "HackWise — IEEE at IIM Indore (IRIS 2026)",
      detail: "National Finalists competing across collegiate engineering teams",
      tag: "National Finalist",
    },
    {
      title: "LLM Prompt Battle — Technovate '26",
      detail: "Debugged systems using AI, analyzed LLM outputs and prompts",
      tag: "Third Prize",
    },
    {
      title: "Deep Reinforcement Learning Agents",
      detail:
        "Trained Deep Q-Learning, A3C, PPO, and SAC agents for PacMan, Lunar Lander, and Kung Fu",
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
    {
      title: "Udemy: Master C++ Programming From Beginner To Advance",
      url: "https://www.udemy.com/certificate/UC-ca3b0f5c-e40b-48fe-91e6-3646f4e793f5/",
    },
  ],
  about: {
    heading: "Technical Stack",
    paragraphs: [
      "Computer Engineering student at PCCOER focused on full-stack web applications and agentic AI—building FastAPI/Django backends, React interfaces, and evaluated multi-agent workflows.",
    ],
    tools: [
      {
        category: "Languages",
        items: ["Python", "C++", "Java", "JavaScript", "TypeScript", "SQL"],
      },
      {
        category: "AI & ML",
        items: [
          "LangGraph",
          "LangChain",
          "Hybrid RAG",
          "DeepEval",
          "XGBoost",
          "Deep RL",
        ],
      },
      {
        category: "Backend & Web",
        items: [
          "FastAPI",
          "Django",
          "React",
          "React Native",
          "Node.js",
          "Celery",
        ],
      },
      {
        category: "Databases & Cloud",
        items: [
          "PostgreSQL",
          "pgvector",
          "Redis",
          "MongoDB",
          "Firebase",
          "GCP",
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
