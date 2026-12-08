export type ProjectGroup =
  | "featured-systems"
  | "applied-ai-systems"
  | "quality-delivery"
  | "engineering-foundations";

export type ProjectVisualTier = "flagship" | "featured" | "supporting" | "compact";

export interface ProjectCase {
  slug: string;
  title: string;
  label: string;
  subtitle: string;
  summary: string;
  group: ProjectGroup;
  visualTier: ProjectVisualTier;
  homepageFeatured: boolean;
  period?: string;
  repoUrl?: string;
  docsUrl?: string;
  screenshot?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption: string;
  };
  tags: string[];
  highlights: string[];
  role?: string;
  outcome?: string;
}

export const site = {
  name: "Tran Quoc Truong",
  shortName: "TQT",
  role: "Applied AI Engineer",
  tagline: "Turning real operational problems into reliable AI systems.",
  location: "Ho Chi Minh City, Vietnam",
  email: "tranquoctruong20@gmail.com",
  github: "https://github.com/truong51972",
  linkedin: "https://www.linkedin.com/in/truong51972/",
  summary:
    "Focused on translating business and operational challenges into practical, reliable AI solutions for enterprise knowledge access, intelligent automation, and AI agent reliability.",
  about:
    "Combines solution architecture and hands-on engineering with ownership from problem framing and architectural decisions to delivery and quality validation."
};

export const cases: ProjectCase[] = [
  {
    slug: "omni-agent",
    screenshot: {
      src: "images/knowledge-builder.webp",
      alt: "Knowledge Builder marks document content and its source file Ready while the document map is Failed and can be retried.",
      width: 1440,
      height: 850,
      caption: "Pre-production Knowledge Builder using the document-readiness test fixture. The current version stays usable when document-map generation fails."
    },
    label: "Flagship AI Platform",
    title: "Omni-Agent — AI Platform",
    subtitle: "Enterprise knowledge engineering, grounded agents, and auditable AI evaluation",
    summary:
      "An independently developed pre-production Applied AI platform combining versioned document knowledge, citation-grounded agent workflows, and reproducible AI-agent assurance.",
    group: "featured-systems",
    visualTier: "flagship",
    homepageFeatured: true,
    period: "2026–Present",
    role: "Solo solution architecture and implementation",
    outcome:
      "Built recoverable document processing, citation-grounded answers, and repeatable BDD evaluation with immutable reports.",
    tags: [
      "LangGraph",
      "FastAPI",
      "Model Context Protocol (MCP)",
      "OpenTelemetry (OTel)",
      "LLM-as-a-Judge",
      "pgvector",
      "PostgreSQL",
      "Hybrid Retrieval",
      "Docling",
      "Guardrails",
      "Celery",
      "React",
      "Playwright",
      "Docker"
    ],
    highlights: [
      "Solution Architecture: Designed project-scoped FastAPI services with independent persistence, authorization boundaries, and durable asynchronous processing across knowledge and assurance workloads.",
      "Knowledge Engineering: Built versioned Docling/OCR processing with PostgreSQL full-text search and pgvector retrieval; recoverable index operations preserve usable document versions.",
      "Agentic RAG & Trust: Orchestrated LangGraph research agents through MCP tools, run-scoped citations, immutable answer evidence, and input/context/output guardrails.",
      "Agent Assurance: Built Git-owned BDD execution via a pytest-bdd SDK, with hosted evidence, semantic evaluation, and immutable reports."
    ]
  },
  {
    slug: "ata",
    screenshot: {
      src: "images/agent-assurance-run.webp",
      alt: "Agent Assurance Run Inspector shows a passing pytest BDD run with four independent samples and redacted fields in the frozen scenario source.",
      width: 1440,
      height: 963,
      caption: "Pre-production Agent Assurance Run Inspector. A local SDK integration test submitted a BDD run with four passing samples. The Frozen source tab shows the scenario and its configuration at the time of the run."
    },
    label: "Award-Winning AI Assurance",
    title: "ATA — Agent Test Agent",
    subtitle: "Quality & evaluation infrastructure for autonomous AI agents",
    summary:
      "An AI agent verification engine I designed and built from scratch to evaluate behavior using runtime evidence.",
    group: "applied-ai-systems",
    visualTier: "featured",
    homepageFeatured: true,
    period: "2026",
    role: "AI Quality Engineer · Independent ATA design and implementation",
    outcome:
      "Team Nova4Test earned 2nd Runner-up (3rd Place) at IVS Hackathon 2026 with ATA. I designed trace-based evaluation for Flezi Polaris, the team solution that later won the Golden Solution Prize.",
    tags: [
      "Agent Evaluation",
      "OpenTelemetry",
      "LLM-as-a-Judge",
      "FastAPI",
      "Celery",
      "LiteLLM Gateway",
      "Redis",
      "PostgreSQL",
      "LangChain",
      "Docker"
    ],
    highlights: [
      "Designed an assurance architecture around FastAPI, LiteLLM/OpenTelemetry evidence capture, asynchronous evaluation, and durable execution records.",
      "Designed record-first behavioral evaluation with a single evaluator workflow, evidence-backed rationales, and targeted retries by semantic group.",
      "Applied worst-record aggregation to preserve decisive failures and return INCONCLUSIVE when evidence is insufficient rather than guessing a verdict."
    ]
  },
  {
    slug: "iqp",
    label: "Enterprise Applied AI",
    title: "IQP — Intelligent Quality Platform",
    subtitle:
      "AI-assisted traceability and code intelligence for enterprise systems",
    summary:
      "An enterprise solution connecting product knowledge, source code, and quality artifacts so engineering teams and AI tools can retrieve traceable context across large codebases.",
    group: "featured-systems",
    visualTier: "featured",
    homepageFeatured: true,
    period: "2026",
    role:
      "AI Engineer · Backend design, retrieval, and code intelligence",
    outcome:
      "Contributed backend retrieval and MCP-enabled context workflows to a working enterprise platform connecting product knowledge, source code, and quality artifacts.",
    tags: [
      "FastAPI",
      "Qdrant",
      "PostgreSQL",
      "Redis",
      "Celery",
      "MCP",
      "React",
      "TypeScript",
      "Docker Compose"
    ],
    highlights: [
      "Designed backend service boundaries for workspace management, graph ingestion and retrieval, code indexing, AI context access, and quality-analysis workflows.",
      "Implemented hybrid retrieval combining semantic, lexical, and graph-based signals to provide scoped context for engineering and AI-assisted tools.",
      "Developed code-intelligence capabilities for indexing source repositories and linking product concepts with related implementation and test assets.",
      "Integrated asynchronous backend services, a React/TypeScript portal, and MCP-compatible AI clients into a workspace-oriented product workflow."
    ]
  },
  {
    slug: "apit",
    label: "Model Engineering & Evaluation",
    title: "APIT — Agent Programmatic Integration Testing",
    subtitle: "An AI-assisted API testing application",
    summary:
      "An AI-assisted API testing system designed to turn API documentation into structured, evaluable test scenarios using an adapted domain model.",
    group: "applied-ai-systems",
    visualTier: "supporting",
    homepageFeatured: true,
    period: "2025",
    docsUrl: "docs/apit-capstone.pdf",
    role: "System Architecture Designer on a three-person capstone team",
    outcome: "On 129 held-out samples, the capstone reported token-level macro-F1 of 0.655 for LoRA-tuned Qwen2.5-3B versus 0.463 for fine-tuned Llama-3.2-3B (+41.5% relative).",
    tags: ["LLM Fine-Tuning", "LoRA/QLoRA", "Qwen", "vLLM", "RunPod", "API Testing", "Evaluation"],
    highlights: [
      "The team used 1,258 bilingual samples: 1,000 training, 129 validation, and 129 test.",
      "The team served the fine-tuned model on RunPod through an OpenAI-compatible vLLM service with quantized inference and runtime LoRA adapters.",
      "The team used an evaluation workflow combining LLM-as-a-Judge, fuzzy matching, and deterministic validation."
    ]
  },
  {
    slug: "banking-automation",
    label: "Industry delivery",
    title: "Banking QA & Cross-Platform Automation",
    subtitle: "Migration testing, API validation, and cross-platform automation",
    summary:
      "Banking migration testing and API, database, web, and mobile validation for FPT Software clients.",
    group: "quality-delivery",
    visualTier: "supporting",
    homepageFeatured: false,
    period: "Jan 2025 – May 2026",
    role: "Manual testing and test automation",
    outcome:
      "Demonstrated cross-platform automation feasibility for Core Banking pre-sales.",
    tags: ["Core Banking", "Katalon Studio", "Appium", "SQL"],
    highlights: [
      "Led and demonstrated an omnichannel automation proof of concept across Web, iOS, and Android.",
      "Designed manual migration test cases and prepared test data from January 2025.",
      "Authored reusable SQL validation queries for transaction and database checks.",
      "Built reusable automation and transaction-validation workflows to support repeatable regression checks."
    ]
  },
  {
    slug: "e-commerce-ai",
    label: "Applied AI system",
    title: "E-Commerce AI Assistant",
    subtitle: "Vector search and conversational product discovery",
    summary:
      "An end-to-end AI shopping assistant that combines filtered vector search and agent-driven conversational retrieval for natural-language product discovery.",
    group: "applied-ai-systems",
    visualTier: "supporting",
    homepageFeatured: false,
    period: "2025",
    repoUrl: "https://github.com/truong51972/E_commerce_AI",
    role: "Implementation-focused system build",
    outcome:
      "Delivered a containerized prototype covering semantic search, conversational consultation, persistence, caching, and service orchestration.",
    tags: ["FastAPI", "LangGraph", "LangChain", "Milvus", "PostgreSQL", "Redis", "Streamlit", "Docker"],
    highlights: [
      "Implemented semantic product retrieval with Milvus, cosine similarity, embeddings, category filters, and price filters.",
      "Built an agent search flow that supplies retrieved product records to an LLM for context-aware consultation.",
      "Structured the system as FastAPI, Streamlit, PostgreSQL, Redis, Milvus, Nginx, and Docker Compose services."
    ]
  },
  {
    slug: "lms",
    label: "Early Product Engineering",
    title: "LMS — Learning & Assessment Platform",
    subtitle:
      "A Django learning platform with a separate AI-assisted monitoring service",
    summary:
      "A full-stack learning and assessment platform covering structured course content, enrollment, quizzes, reporting, role-based workflows, and a separately deployed face-detection service.",
    group: "engineering-foundations",
    visualTier: "supporting",
    homepageFeatured: false,
    period: "2024",
    repoUrl: "https://github.com/truong51972/LMS",
    role:
      "Solo developer of the initial version and primary developer in the extended team project",
    outcome:
      "Built the initial product independently, then continued as a primary developer when its core design was adopted into a larger team implementation.",
    tags: [
      "Django",
      "FastAPI",
      "PyTorch",
      "Docker Compose",
      "Nginx",
      "Cloudflare Tunnel",
      "Pandas",
      "Plotly",
      "SQLite/MySQL",
      "Bootstrap"
    ],
    highlights: [
      "Built the initial standalone version including course administration, online quizzes, and custom Django role-based access rules.",
      "Integrated a separate FastAPI face-detection service to run computer-vision inference independently from the main Django application.",
      "Configured multi-service deployment with Docker Compose, Nginx, and Cloudflare Tunnel to support external access and static file serving.",
      "Developed course content ingestion and examination utilities to convert raw spreadsheet inputs into structured assessment JSON."
    ]
  },
  {
    slug: "self-driving-car",
    label: "Earlier AI research",
    title: "Self-driving Car Problem",
    subtitle: "YOLOv8 perception, lane segmentation, and PID control in simulation",
    summary:
      "A simulated autonomous-driving pipeline combining YOLOv8-based perception, lane segmentation, OpenCV processing, and PID steering control inside a Unity environment.",
    group: "engineering-foundations",
    visualTier: "compact",
    homepageFeatured: false,
    period: "2024",
    repoUrl: "https://github.com/truong51972/self_driving_car",
    docsUrl: "docs/self-driving-car-problem.pdf",
    role: "Sole author and end-to-end ML/controls implementer",
    outcome: "Completed the simulation benchmark in 125.8 seconds with full marks.",
    tags: ["YOLOv8", "PyTorch", "OpenCV", "Computer Vision", "Segmentation", "PID Control", "Unity"],
    highlights: [
      "Second Prize at the FPT University Scientific Research Festival 2024.",
      "Built YOLOv8 traffic-sign classification and lane segmentation workflows.",
      "Implemented bird-view lane processing and PID-based steering control in a Unity simulation loop."
    ]
  },
  {
    slug: "plant-disease-detection",
    label: "Earlier computer vision system",
    title: "Leaf-Based Plant Disease Detection",
    subtitle: "PyTorch classification with segmentation-assisted preprocessing and visual explanations",
    summary:
      "A PyTorch computer-vision pipeline for plant disease classification that combines image preprocessing, CNN inference, class-specific thresholds, and Grad-CAM++ explanations behind a FastAPI service.",
    group: "engineering-foundations",
    visualTier: "compact",
    homepageFeatured: false,
    period: "2024",
    repoUrl: "https://github.com/truong51972/Leaf-Based_Plant_Disease_Detection",
    role: "Implementation-focused prototype",
    outcome:
      "Implemented an end-to-end computer-vision prototype covering data loading, training, inference, explainability, and API integration.",
    tags: ["PyTorch", "Torchvision", "ResNet", "Grad-CAM", "FastAPI", "SQLite", "Pandas", "NumPy"],
    highlights: [
      "Built train, validation, and test pipelines with PyTorch ImageFolder and DataLoader.",
      "Trained and served ResNet-based classifiers for tomato and potato disease categories.",
      "Combined SAM-assisted preprocessing with Grad-CAM++ to produce interpretable prediction heatmaps."
    ]
  }
];

export const timeline = [
  {
    period: "Dec 2024 — Present",
    title: "AI Engineer since Dec 2026 · Previously Automation Tester",
    org: "FPT Software · IVS business unit · Ho Chi Minh City, Vietnam",
    bullets: [
      "IQP (Code Intelligence): Designed multi-repository code intelligence combining semantic, lexical, and code-graph retrieval to provide traceable implementation and test context through MCP-enabled AI workflows.",
      "Flezi Polaris (AI Quality Engineer): Designed trace reconstruction and evidence-backed quality gates for the team solution.",
      "Banking QA: Started migration testing in Jan 2025, then built reusable API, SQL, and cross-platform regression checks."
    ]
  },
  {
    period: "Sep 2024 — Dec 2024",
    title: "Full-Stack Developer Intern",
    org: "FPT Software · FPT Software Academy (FSA) business unit · Ho Chi Minh City, Vietnam",
    bullets: [
      "Built the core backend for an online learning and assessment platform using Django with role-based access control and automated exam workflows.",
      "Integrated a separate FastAPI computer-vision service for AI-assisted real-time exam proctoring and face detection.",
      "Containerized and deployed the multi-service architecture using Docker Compose, Nginx reverse proxy, and Cloudflare Tunnel."
    ]
  }
];

export interface AchievementImage {
  src: string;
  alt: string;
  caption: string;
}

export interface Achievement {
  id: string;
  title: string;
  badge: string;
  category: "Hackathon" | "Research" | "Competition";
  period: string;
  org: string;
  team?: string;
  role: string;
  description: string;
  keyContributions: string[];
  images: AchievementImage[];
  projectSlug?: string;
  projectLabel?: string;
}

export const achievements: Achievement[] = [
  {
    id: "ivs-solution-day-2026",
    title: "Golden Solution Prize (1st Place) — IVS Solution Day 2.0 2026",
    badge: "Golden Solution Prize",
    category: "Competition",
    period: "Sep 2026",
    org: "IVS Solution Day 2.0 · FPT Software",
    role: "AI Quality Engineer · Trace-based evaluation for Flezi Polaris",
    description:
      "The Flezi Polaris team received the Golden Solution Prize for its AI agent assurance solution.",
    keyContributions: [
      "Framed AI-agent reliability as a measurable assurance problem with explicit requirements and quality gates",
      "Designed trace-based evidence capture and behavioral evaluation across multi-turn agent executions",
      "Designed reproducible regression analysis and evidence-backed quality gates"
    ],
    images: [
      {
        src: "images/ivs-solution-day-2026-gold.jpg",
        alt: "Flezi Polaris team receiving the Golden Solution Prize at IVS Solution Day 2.0 2026",
        caption: "Golden Solution Prize (1st place), IVS Solution Day 2.0, September 2026"
      }
    ],
    projectSlug: "ata",
    projectLabel: "Explore Agent Assurance Case Study"
  },
  {
    id: "ivs-hackathon-2026",
    title: "2nd Runner-up (3rd Place) — IVS Hackathon 2026",
    badge: "2nd Runner-up",
    category: "Hackathon",
    period: "Aug 2026",
    org: "IVS Hackathon 2026 (FPT Software)",
    team: "Nova4Test · IVS HCM",
    role: "AI Quality Engineer · Independent ATA design and implementation",
    description:
      "Team Nova4Test earned 2nd Runner-up (3rd Place) with ATA, the agent verification engine I built from scratch.",
    keyContributions: [
      "Architected LiteLLM & OpenTelemetry instrumentation capturing full multi-turn execution trajectories",
      "Designed idempotent trace reconstruction pipelines keyed by trace/span identity with PostgreSQL & MinIO",
      "Implemented deterministic quality gates and LLM-as-a-Judge evaluators for reliable agent verification"
    ],
    images: [
      {
        src: "images/ivs-hackthon-2nd.jpg",
        alt: "Team Nova4Test receiving 2nd Runner-up award at IVS Hackathon 2026",
        caption: "Award Ceremony: Team Nova4Test awarded 2nd Runner-up at IVS Hackathon 2026"
      },
      {
        src: "images/presenting.jpg",
        alt: "Tran Quoc Truong pitching the Agent Assurance engine on stage",
        caption: "Technical Defense: Truong presenting the agent evaluation architecture before judges"
      }
    ],
    projectSlug: "ata",
    projectLabel: "Explore Agent Assurance Case Study"
  },
  {
    id: "research-paper-2024",
    title: "Second Prize — FPT University Scientific Research Festival 2024",
    badge: "Second Prize (Giải Nhì)",
    category: "Research",
    period: "Apr 2024",
    org: "FPT University",
    role: "Sole author & end-to-end ML/controls implementer",
    description:
      "Sole-authored and implemented the autonomous-driving research end to end, from data labeling and model training through YOLOv8 perception, lane segmentation, PID steering control, and Unity-based evaluation.",
    keyContributions: [
      "Prepared and labeled training data, then trained YOLOv8 models for traffic-sign recognition and lane segmentation",
      "Built the perception pipeline with lane-mask processing and bird's-eye view projection",
      "Engineered PID-style steering control and completed the Unity benchmark with full marks"
    ],
    images: [
      {
        src: "images/second-prize-award-wide.webp",
        alt: "Second Prize presentation at the FPT University Scientific Research Festival 2024",
        caption: "Second Prize for autonomous driving research at the FPT University Scientific Research Festival 2024"
      }
    ],
    projectSlug: "self-driving-car",
    projectLabel: "Explore Self-Driving Car Case Study"
  }
];

export const education = [
  {
    degree: "Master of Software Engineering in AI",
    org: "FPT School of Business & Technology",
    period: "May 2026 — Present",
    note: "Software engineering focus for applied AI systems."
  },
  {
    degree: "Bachelor of Artificial Intelligence",
    org: "FPT University",
    period: "2021 — 2025",
    note: "Computer vision, machine learning, AI evaluation, and LLM systems."
  }
];

export const skillGroups = [
  {
    title: "AI & Agent Systems",
    items: [
      "LangGraph",
      "Model Context Protocol (MCP)",
      "Tool Calling",
      "Citation-Grounded RAG",
      "Hybrid Retrieval",
      "Qdrant",
      "Docling",
      "Context Engineering"
    ]
  },
  {
    title: "Model & Retrieval Engineering",
    items: [
      "PyTorch",
      "Hugging Face Transformers",
      "PEFT",
      "Unsloth",
      "LoRA/QLoRA",
      "vLLM",
      "Synthetic Data",
      "Vector Search"
    ]
  },
  {
    title: "Backend & Platform Engineering",
    items: [
      "Python",
      "FastAPI",
      "Django / DRF",
      "SQLAlchemy",
      "PostgreSQL",
      "Redis",
      "Celery",
      "SSE / Streaming APIs",
      "Docker"
    ]
  },
  {
    title: "Solution Reliability & Evaluation",
    items: [
      "Solution Architecture",
      "OpenTelemetry (OTel)",
      "LiteLLM",
      "LLM-as-a-Judge",
      "Runtime Trace Reconstruction",
      "Regression Testing",
      "Deterministic Quality Gates",
      "Guardrails",
      "Data Integrity & Auditability"
    ]
  },
  {
    title: "Test Automation & Quality Engineering",
    items: [
      "Playwright",
      "Cypress",
      "Katalon Studio",
      "Postman",
      "API Testing",
      "Regression Testing",
      "SQL Validation"
    ]
  }
];

export const supportingTools = ["Astro", "Streamlit", "React", "TypeScript"];
