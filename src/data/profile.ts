import { parse } from "yaml";
import catalogYaml from "../../Tran_Quoc_Truong_CV.yaml?raw";

const catalog = parse(catalogYaml) as {
  cv: { name: string; location: string; email: string };
  facts: {
    technical_skills: Record<string, { label: string; details: string }>;
    education: Record<string, { institution: string; degree: string; area: string; start_date: string | number; end_date: string | number }>;
    languages: Record<string, { label: string; details: string }>;
    featured_projects: Record<string, { name: string; summary: string; highlights: Record<string, string> }>;
    experience: Record<string, {
      company: string;
      position: string;
      start_date: string;
      end_date: string;
      summary?: string;
      highlights: Record<string, string>;
    }>;
    achievements: Record<string, { name: string; date: string; summary: string }>;
  };
};

const monthYear = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC"
});

function formatMonth(value: string | number) {
  const date = String(value);
  if (date === "present") return "Present";
  if (/^\d{4}$/.test(date)) return date;
  return monthYear.format(new Date(`${date}-01T00:00:00Z`));
}

export interface ProjectCase {
  slug: string;
  title: string;
  summary: string;
  period?: string;
  repoUrl?: string;
  docsUrl?: string;
  screenshot?: { name: string; src: string; alt: string; width: number; height: number; caption: string };
  tags: string[];
  highlights: string[];
  role?: string;
  outcome?: string;
}

export const site = {
  name: catalog.cv.name,
  shortName: "TQT",
  role: "AI Engineer & AI Quality Engineer",
  tagline: "Turning real operational problems into reliable AI systems.",
  location: catalog.cv.location,
  email: catalog.cv.email,
  github: "https://github.com/truong51972",
  codingKit: "https://github.com/truong51972/coding-kit",
  linkedin: "https://www.linkedin.com/in/truong51972/",
  summary:
    "AI Engineer and AI Quality Engineer with two years of professional software and quality engineering experience, focused on reliable AI solutions for enterprise knowledge access, intelligent automation and AI agent assurance.",
  about:
    "Combines solution architecture and hands-on engineering with Agentic SDLC, integrating AI coding agents, context engineering, automated verification and human review from problem framing to delivery."
};

const vehicle = catalog.facts.featured_projects["vehicle-detection"];

export const cases: ProjectCase[] = [
  {
    slug: "omni-agent",
    screenshot: {
      name: "Knowledge Builder",
      src: "images/knowledge-builder.webp",
      alt: "Knowledge Builder shows document content and source file Ready while document map generation has failed.",
      width: 1440, height: 850,
      caption: "Pre-production document-readiness test fixture: the usable document remains available when document-map generation fails."
    },
    title: "Omni-Agent — AI Platform",
    summary:
      "I built this pre-production platform to answer questions from versioned documents with verifiable citations and to test agent behavior with repeatable scenarios.",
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
      name: "Agent Assurance",
      src: "images/agent-assurance-run.webp",
      alt: "Agent Assurance Run Inspector shows a passing pytest-bdd run with four samples and redacted frozen scenario fields.",
      width: 1440, height: 963,
      caption: "Pre-production Omni-Agent Run Inspector: a local SDK integration test submitted four passing BDD samples, with frozen scenario configuration."
    },
    title: "ATA — Agent Test Agent",
    summary:
      "An AI agent verification engine I designed and built from scratch to evaluate behavior using runtime evidence.",
    period: "2026",
    role: "AI Quality Engineer · Independent ATA design and implementation",
    outcome:
      "The team earned 2nd Runner-up (3rd Place) at IVS Hackathon 2026 with ATA. I designed trace-based evaluation for Flezi Polaris, the team solution that later won the Golden Solution Prize.",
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
    title: "IQP — Intelligent Quality Platform",
    summary:
      "An enterprise solution connecting product knowledge, source code, and quality artifacts so engineering teams and AI tools can retrieve traceable context across large codebases.",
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
    title: "APIT — Agent Programmatic Integration Testing",
    summary:
      "A capstone system that generates structured tests from API specifications using a fine-tuned language model.",
    period: "2025",
    docsUrl: "docs/apit-capstone.pdf",
    role: "System Architecture Designer on a three-person capstone team",
    outcome: "For structured API test generation on 129 held-out samples, the capstone reported token-level macro-F1 of 0.655 for LoRA-tuned Qwen2.5-3B versus 0.463 for fine-tuned Llama-3.2-3B (+41.5% relative).",
    tags: ["LLM Fine-Tuning", "LoRA/QLoRA", "Qwen", "vLLM", "RunPod", "API Testing", "Evaluation"],
    highlights: [
      "The team used 1,258 bilingual samples: 1,000 training, 129 validation, and 129 test.",
      "The team served the fine-tuned model on RunPod through an OpenAI-compatible vLLM service with quantized inference and runtime LoRA adapters.",
      "The team used an evaluation workflow combining LLM-as-a-Judge, fuzzy matching, and deterministic validation."
    ]
  },
  {
    slug: "banking-automation",
    title: "Banking QA & Cross-Platform Automation",
    summary:
      "Banking migration testing and API, database, web, and mobile validation for FPT Software clients.",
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
    title: "E-Commerce AI Assistant",
    summary:
      "An end-to-end AI shopping assistant that combines filtered vector search and agent-driven conversational retrieval for natural-language product discovery.",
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
    title: "LMS — Learning & Assessment Platform",
    summary:
      "A full-stack learning and assessment platform covering structured course content, enrollment, quizzes, reporting, role-based workflows, and a separately deployed face-detection service.",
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
    slug: "vehicle-detection",
    title: vehicle.name,
    summary: vehicle.summary,
    period: "Ongoing",
    tags: ["BDD100K", "YOLO26n", "Computer Vision", "Image Preprocessing", "Model Evaluation"],
    highlights: Object.values(vehicle.highlights)
  },
  {
    slug: "self-driving-car",
    title: "Self-driving Car Problem",
    summary:
      "A simulated autonomous-driving pipeline combining YOLOv8-based perception, lane segmentation, OpenCV processing, and PID steering control inside a Unity environment.",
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
    title: "Leaf-Based Plant Disease Detection",
    summary:
      "A PyTorch computer-vision pipeline for plant disease classification that combines image preprocessing, CNN inference, class-specific thresholds, and Grad-CAM++ explanations behind a FastAPI service.",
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

export const timeline = Object.values(catalog.facts.experience).map((entry) => ({
  employer: entry.company,
  title: entry.position,
  period: `${formatMonth(entry.start_date)} — ${formatMonth(entry.end_date)}`,
  summary: entry.summary,
  bullets: Object.values(entry.highlights)
}));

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
    title: catalog.facts.achievements["solution-day"].name,
    badge: "Golden Solution Prize",
    category: "Competition",
    period: formatMonth(catalog.facts.achievements["solution-day"].date),
    org: "IVS Solution Day 2.0 · FPT Software",
    role: "AI Engineer & AI Quality Engineer · Flezi Polaris",
    description: catalog.facts.achievements["solution-day"].summary,
    keyContributions: [
      "Framed AI-agent reliability as a measurable assurance problem with explicit requirements and quality gates",
      "Designed trace-based evidence capture and behavioral evaluation across multi-turn agent executions",
      "Designed reproducible regression analysis and evidence-backed quality gates"
    ],
    images: [
      {
        src: "images/ivs-solution-day-2026-gold.webp",
        alt: "Flezi Polaris team receiving the Golden Solution Prize at IVS Solution Day 2.0 2026",
        caption: "Golden Solution Prize (1st place), IVS Solution Day 2.0, September 2026"
      }
    ],
    projectSlug: "ata",
    projectLabel: "Explore Agent Assurance Case Study"
  },
  {
    id: "ivs-hackathon-2026",
    title: catalog.facts.achievements["hackathon"].name,
    badge: "2nd Runner-up",
    category: "Hackathon",
    period: formatMonth(catalog.facts.achievements["hackathon"].date),
    org: "IVS Hackathon 2026 (FPT Software)",
    role: "AI Quality Engineer · Independent ATA design and implementation",
    description: catalog.facts.achievements.hackathon.summary,
    keyContributions: [
      "Architected LiteLLM & OpenTelemetry instrumentation capturing full multi-turn execution trajectories",
      "Designed idempotent trace reconstruction pipelines keyed by trace/span identity with PostgreSQL & MinIO",
      "Implemented deterministic quality gates and LLM-as-a-Judge evaluators for reliable agent verification"
    ],
    images: [
      {
        src: "images/ivs-hackathon-2nd.webp",
        alt: "Team Nova4Test receiving 2nd Runner-up award at IVS Hackathon 2026",
        caption: "Award Ceremony: Team Nova4Test awarded 2nd Runner-up at IVS Hackathon 2026"
      },
      {
        src: "images/presenting.webp",
        alt: "Tran Quoc Truong pitching the Agent Assurance engine on stage",
        caption: "Presenting the agent evaluation architecture before judges"
      }
    ],
    projectSlug: "ata",
    projectLabel: "Explore Agent Assurance Case Study"
  },
  {
    id: "research-paper-2024",
    title: catalog.facts.achievements["research"].name,
    badge: "Second Prize (Giải Nhì)",
    category: "Research",
    period: formatMonth(catalog.facts.achievements["research"].date),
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

export const education = Object.values(catalog.facts.education).map((entry) => ({
  degree: `${entry.degree} in ${entry.area}`,
  org: entry.institution,
  period: `${formatMonth(entry.start_date)} — ${formatMonth(entry.end_date)}`
}));

const skillItems = (details: string) => [...new Set(details.split(",").map((item) => item.trim()))];

const skillOrder = ["agents", "evaluation", "harness", "backend", "models", "testing", "delivery", "vision"];
const orderedSkills = skillOrder.map((id) => [id, catalog.facts.technical_skills[id]] as const);

export const skillGroups = orderedSkills.map(([, entry]) => ({
  title: entry.label,
  items: skillItems(entry.details)
}));

// The homepage combines model and vision capabilities.
export const homepageSkillGroups = orderedSkills
  .filter(([id]) => id !== "vision")
  .map(([id, entry]) => ({
    title: id === "models" ? "ML, Vision & Model Serving" : entry.label,
    items: id === "models"
      ? [...new Set([...skillItems(entry.details), ...skillItems(catalog.facts.technical_skills.vision.details).filter((item) => item !== "Python")])]
      : skillItems(entry.details)
  }));

export const languages = Object.values(catalog.facts.languages);
