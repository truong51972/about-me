# LinkedIn profile — desired state

Profile: https://www.linkedin.com/in/truong51972/

This is the LinkedIn-specific presentation specification, not a snapshot of the live profile. Use English for the public content. Reconcile the actual profile against this document; do not assume any previous migration has been applied.

## 1. Sources and scope

- [Shared factual catalog](Tran_Quoc_Truong_CV.yaml): identity, employment, education, skills and evidence.
- [Portfolio data](src/data/profile.ts): public project descriptions, roles and recognition.
- [Evidence review](cv/evidence.md): attribution, verified claims and publication boundaries.
- [Repository guidelines](AGENTS.md): solution-first positioning and consistency.

The factual catalog and evidence take precedence over this presentation guide. If sources conflict or a required fact is missing, retain the verified existing value and report the discrepancy. Do not invent facts. Do not edit source files or change the public profile's privacy settings as part of reconciliation.

## 2. Profile

**Name:** Tran Quoc Truong

**Location:** Ho Chi Minh City, Vietnam

**Headline (exact):**

AI Engineer & AI Quality Engineer | Agentic AI, RAG & AI Assurance

**About (copy-ready):**

I am an AI Engineer and AI Quality Engineer focused on solving operational problems through reliable AI systems, including enterprise knowledge access, intelligent automation, and AI agent assurance. I combine solution architecture and hands-on engineering with Agentic SDLC, integrating AI coding agents, context engineering, automated verification and human review.

At FPT Software, my work has included enterprise code intelligence, hybrid retrieval, MCP-enabled workflows, AI agent evaluation, and software test automation. I independently develop Omni-Agent, a pre-production platform for document intelligence, grounded agent workflows, and reproducible AI evaluation.

Portfolio: https://portfolio.truong51972.id.vn/

**Website:** https://portfolio.truong51972.id.vn/

**GitHub:** https://github.com/truong51972

Preserve existing verified contact information and its visibility. Do not publish an email address or phone number, change the industry or location beyond the verified facts, or modify photo/banner without explicit authorization.

## 3. Experience

Use the existing official FPT Software company page for all three positions. IVS and FSA are business units, not separate employers. Company tenure begins Sep 2024 and includes the internship; do not describe all tenure as full-time. Match entries by employer, role and month-level dates.

### AI Engineer

- Employer: FPT Software
- Business unit: IVS
- Dates: Dec 2026 – Present
- Location: Ho Chi Minh City, Vietnam
- Description:

AI engineering at IVS, FPT Software, with a professional focus on reliable AI systems and AI quality engineering.

Do not attribute pre-Dec 2026 project achievements to this new appointment. No specific new delivery outcomes are verified yet. The headline may include both recognized role names, but AI Quality Engineer is not a separately verified employment appointment.

### Automation Tester

- Employer: FPT Software
- Business unit: IVS
- Dates: Dec 2024 – Dec 2026
- Location: Ho Chi Minh City, Vietnam
- Description:

Worked on software quality engineering and AI solution initiatives within IVS, including project-level AI Engineer and AI Quality Engineer responsibilities.

- IQP: Designed multi-repository code intelligence and hybrid retrieval combining semantic, lexical and code-graph signals. Integrated workspace-scoped backend services, asynchronous indexing and MCP-compatible AI clients.
- ATA: Independently built an AI agent verification engine from scratch; Team Nova4Test earned 2nd Runner-up (3rd Place) at IVS Hackathon 2026.
- Flezi Polaris: Worked as an AI Engineer and AI Quality Engineer, designing trace reconstruction and evidence-backed quality gates. The team won the Golden Solution Prize at IVS Solution Day 2.0 2026.
- Oil & Gas QA automation (Jun–Dec 2026): Migrated Cypress tests to Playwright, applied Page Objects and environment readiness checks, restricted cleanup to test-owned data, and integrated automated testing into CI/CD.
- Banking QA (from Jan 2025): Designed migration test cases and reusable API and SQL regression checks. Led a cross-platform Web, iOS and Android automation proof of concept for pre-sales using Katalon Studio and Appium.

Do not disclose client names, private repositories, internal endpoints, contract value, or unverified scope and savings. The pre-sales proof of concept is not a signed contract.

### Full-Stack Developer Intern

- Employer: FPT Software
- Business unit: FPT Software Academy (FSA)
- Employment type: Internship
- Dates: Sep 2024 – Dec 2024
- Location: Ho Chi Minh City, Vietnam
- Description:

- Built the core backend for an online learning and assessment platform using Django with role-based access control and automated exam workflows.
- Integrated a separate FastAPI computer-vision service for AI-assisted real-time exam proctoring and face detection.
- Containerized and deployed the multi-service architecture using Docker Compose, Nginx and Cloudflare Tunnel.

Preserve verified employment-type fields where not specified. Group these positions under FPT Software if supported. Do not add a separate employer or employment position for a project.

## 4. Projects

Reconcile the core projects first. Titles and descriptions below are public-facing copy; role, period and associations are metadata, not additional employment titles. Where month-level project dates are unverified, preserve verified existing dates or omit optional date fields. Do not invent dates required by the UI. Use only public portfolio links after confirming the destination is accessible.

### Core — Omni-Agent — AI Platform

- Role: Independent developer (solution architecture and implementation)
- Period: 2026 – Present (portfolio year precision)
- Link: https://portfolio.truong51972.id.vn/projects/omni-agent/
- Description:

Independently designed and built a pre-production AI platform for document intelligence, grounded agent workflows, and reproducible AI-agent evaluation.

- Built project-scoped services with authorization boundaries, durable asynchronous processing, and recoverable document indexing.
- Implemented versioned Docling/OCR processing and PostgreSQL/pgvector hybrid retrieval with MCP knowledge access.
- Orchestrated LangGraph research agents with run-scoped citations, answer evidence and guardrails.
- Built a pytest-bdd SDK for Git-owned BDD tests, with server-side evidence capture, semantic evaluation and immutable reports.

Replace stale test-case-generation, bug prediction and Knowledge Graph/GNN positioning. Do not claim production maturity, commercial features, pricing, or completed roadmap items.

### Core — Flezi Polaris — AI Agent Assurance

- Role: AI Engineer & AI Quality Engineer
- Period: 2026
- Association: FPT Software, Automation Tester position
- Description:

Contributed to the Flezi Polaris team solution by designing trace reconstruction and evidence-backed quality gates for behavioral evaluation of multi-turn AI agents. Helped translate agent reliability requirements into reproducible verification workflows.

The team won the Golden Solution Prize (1st Place) at IVS Solution Day 2.0 2026.

Do not claim sole ownership of Flezi Polaris. Keep this project separate from ATA.

### Core — ATA — Agent Test Agent

- Role: AI Quality Engineer; independent engine design and implementation
- Period: 2026
- Association: FPT Software, Automation Tester position
- Link: https://portfolio.truong51972.id.vn/projects/ata/
- Description:

Designed and built ATA from scratch as an AI agent verification engine for reproducible behavioral evaluation.

- Captured multi-turn runtime evidence through LiteLLM and OpenTelemetry and reconstructed execution records for asynchronous evaluation.
- Designed record-first semantic evaluation with evidence-backed rationales, targeted retries and worst-record aggregation to preserve decisive failures.
- Used explicit inconclusive outcomes when evidence was insufficient.

Team Nova4Test earned 2nd Runner-up (3rd Place) at IVS Hackathon 2026 with ATA.

If an existing entry combines ATA and Flezi Polaris, identify which project it represents before editing it; create only the missing distinct project. Preserve related award records and associations.

### Core — IQP — Intelligent Quality Platform

- Role: AI Engineer
- Period: Feb–Jun 2026 (owner-confirmed project history; portfolio uses 2026)
- Association: FPT Software, Automation Tester position
- Link: https://portfolio.truong51972.id.vn/projects/iqp/
- Description:

Contributed to an enterprise code-intelligence platform connecting product knowledge, source code and quality artifacts for traceable engineering context.

- Designed backend service boundaries and workspace-scoped asynchronous indexing.
- Implemented hybrid retrieval combining semantic, lexical and code-graph signals.
- Integrated MCP-compatible AI clients for scoped implementation and testing context.

Keep this at the level already approved for the public portfolio. No private source URLs or proprietary details.

### Core — APIT — Agent Programmatic Integration Testing

- Role: System Architecture Designer and performance optimization contributor, three-person capstone team
- Period: 2025
- Link: https://portfolio.truong51972.id.vn/projects/apit/
- Description:

An AI-assisted API testing system that generates structured test scenarios from API documentation using a fine-tuned LLM, pgvector-backed retrieval and hybrid evaluation.

- The team used 1,258 bilingual samples: 1,000 training, 129 validation and 129 test.
- On 129 held-out samples for structured API test generation, LoRA-tuned Qwen2.5-3B achieved token-level macro-F1 of 0.655 versus 0.463 for fine-tuned Llama-3.2-3B (+41.5% relative).
- The team served the adapted model on RunPod via an OpenAI-compatible vLLM service and combined LLM-as-a-Judge, fuzzy matching and deterministic JSON-schema validation.

These are capstone team results, not production improvements or individual model-training ownership.

### Supporting — Vehicle Detection — BDD100K Preprocessing Experiments

- Role: Research project
- Period: Ongoing; preserve verified start date
- Link: https://portfolio.truong51972.id.vn/projects/vehicle-detection/
- Description:

An ongoing computer-vision study comparing offline image-enhancement policies under a shared YOLO26n fine-tuning and evaluation protocol. Defined frozen, group-separated data splits and built versioned preprocessing, training and development-evaluation workflows. Designed paired comparisons with source-group bootstrap intervals; the final holdout remains sealed.

No final performance or improvement claim is authorized.

### Supporting — E-Commerce AI Assistant — Conversational RAG & Search

- Period: 2025
- Link: https://portfolio.truong51972.id.vn/projects/e-commerce-ai/
- Description:

Built a containerized AI shopping-assistant prototype combining filtered semantic product retrieval with Milvus and conversational consultation using LangGraph/LangChain. Integrated FastAPI, PostgreSQL, Redis and vector search.

### Supporting — LMS — Learning & Assessment Platform

- Period: 2024
- Association: FPT Software, Full-Stack Developer Intern
- Link: https://portfolio.truong51972.id.vn/projects/lms/
- Description:

Built the initial learning and assessment platform independently, then continued as a primary developer in the extended team implementation. Developed Django course and examination workflows, role-based access rules, a separate FastAPI face-detection service and multi-service Docker deployment.

### Supporting — Self-Driving Car — Perception & Control Research

- Period: 2024
- Link: https://portfolio.truong51972.id.vn/projects/self-driving-car/
- Description:

Independently implemented a Unity-based autonomous-driving research pipeline from dataset labeling and YOLOv8 perception to lane segmentation, OpenCV processing and PID steering control. Received Second Prize at the FPT University Scientific Research Festival 2024.

Remove stale 60% driving-accuracy claims. Do not present simulation scores as real-world driving accuracy; this refresh omits simulation timing and scoring to follow the conservative CV evidence baseline.

### Historical — Leaf-Based Plant Disease Detection

If an existing project is present, retain it with an evidence-based description:

Implemented a PyTorch plant-disease classification prototype with segmentation-assisted preprocessing, FastAPI inference and Grad-CAM++ explanations.

For supporting projects, refresh existing entries first; add missing ones only after core projects are complete and the UI permits accurate metadata. Preserve other verified historical entries unless explicitly identified as stale. Remove speculative business-impact percentages from prototypes. Do not add duplicate banking or oil and gas QA projects; the Experience section already covers their public scope.

## 5. Education

| School | Degree | Field of study | Dates |
| --- | --- | --- | --- |
| FPT School of Business & Technology | Master | Software Engineering in AI | May 2026 – Present |
| FPT University | Bachelor | Artificial Intelligence | 2021–2025 |

Use the verified school entry and preserve existing credentials and education details. For the ongoing master, do not invent an expected graduation date or expand the degree into an unverified official title. Confirm the exact official degree/program wording against enrollment evidence before replacing a verified existing value. Do not mark it completed.

## 6. Licenses & certifications

- Preserve all existing verified Coursera/FPT University certificates, credential URLs, IDs and issue dates.
- Add the two 2026 Agile certificates from FSB only after obtaining their actual certificates or verified credential records. Copy the exact certificate title, issuing organization, issue date and credential URL/ID where supplied. FSB as the education context does not automatically mean FSB is the issuer.
- Do not create placeholder certificate entries or infer issuers, dates or IDs. If evidence is unavailable, report both as pending.
- Where ordering is supported, prefer most recent first. Preserve valid older credentials and do not remove endorsements or associations.

## 7. Honors & awards

| Exact award title | Date | Description |
| --- | --- | --- |
| Golden Solution Prize (1st Place) — IVS Solution Day 2.0 2026 | Sep 2026 (event Sep 18) | The Flezi Polaris team won the Golden Solution Prize. I contributed trace reconstruction and evidence-backed quality gates as an AI Engineer and AI Quality Engineer. |
| 2nd Runner-up (3rd Place) — IVS Hackathon 2026 | Aug 2026 | Team Nova4Test earned 3rd Place with ATA, the AI agent verification engine I independently built from scratch. |
| Second Prize — FPT University Scientific Research Festival 2024 | Apr 2024 | Independently completed autonomous-driving research from dataset labeling and YOLOv8 training to lane segmentation, PID steering and Unity-based evaluation. |

Associate the first two with their respective FPT Software work/project where supported, and the third with FPT University. Keep other verified older research, C/C++, STEM and electronics awards; do not invent their precise dates or titles. Prefer editing matching awards and preserving attached evidence. Do not label 2nd Runner-up as 2nd Place.

## 8. Skills

Recruiter discoverability matters, but evidence takes priority. Use standardized LinkedIn autocomplete labels, not arbitrary custom variants. Names below are concepts. Preserve useful endorsed skills and context associations. Aim for roughly 35–40 high-signal skills, not a hard cap that requires deleting endorsements.

**Top skills, in priority order:** Artificial Intelligence (AI), Python, Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), AI Agents / Agentic AI.

| Capability | Priority concepts |
| --- | --- |
| AI engineering | Artificial Intelligence, Python, LLMs, Generative AI, RAG, AI Agents, Machine Learning, LangGraph, LangChain, MCP, Hybrid Retrieval |
| AI assurance | LLM Evaluation, OpenTelemetry, Prompt Engineering, Guardrails |
| Backend | Backend Development, FastAPI, Django, PostgreSQL, Redis, Celery, REST APIs, SQL, Vector Databases |
| ML and serving | PyTorch, Hugging Face Transformers, Fine-Tuning, LoRA, vLLM, Computer Vision |
| Quality engineering | Test Automation, API Testing, Regression Testing, Integration Testing, Playwright, Cypress, Pytest, Katalon Studio, Postman |
| Delivery | Docker, CI/CD, Linux |

Add core concepts first. Secondary evidence includes pgvector, Qdrant (IQP), LiteLLM, Docling, Appium, Django REST Framework, GitLab CI/CD, Azure DevOps, GitHub Copilot and OpenAI Codex where supported. Do not add every niche tool or force unavailable labels. QA skills remain visible, but should not dominate the top skills. Preserve useful existing AI development tool skills when supported; do not expand them into a tool inventory.

**Context associations (only where the UI supports them):**

| Context | Representative skills |
| --- | --- |
| AI Engineer, IVS (Dec 2026–present) | Artificial Intelligence, AI Engineering if standardized; no unverified new project tool associations |
| Automation Tester, IVS (Dec 2024–Dec 2026) | AI Agents, RAG, MCP, Python, FastAPI, Qdrant/Vector Databases, OpenTelemetry, LLM Evaluation, PostgreSQL, SQL, Test Automation, API Testing, Playwright, Cypress, Katalon Studio, CI/CD |
| Full-Stack Developer Intern | Python, Django, FastAPI, Backend Development, Computer Vision, Docker |
| Omni-Agent | RAG, LangGraph, MCP, pgvector, PostgreSQL, Pytest, LLM Evaluation, Docker |
| ATA / Flezi Polaris | AI Agents, LLM Evaluation, OpenTelemetry, LiteLLM where supported |
| APIT / education | Machine Learning, Fine-Tuning, PyTorch, LoRA, vLLM, LLM Evaluation |
| Vehicle Detection / self-driving | Computer Vision, PyTorch, Machine Learning |

Map synonyms only when a standardized equivalent is available. Avoid duplicate synonyms unless independently useful. If no confident mapping exists, skip the concept and report it. Do not remove an endorsed skill merely because it is lower priority.

## 9. Featured

Prefer the following public links, in order where reordering is supported:

1. **Personal Portfolio — AI Engineer & AI Quality Engineer** — https://portfolio.truong51972.id.vn/
2. **AI Engineer CV** — https://portfolio.truong51972.id.vn/cv/ (public CV page, with current downloadable versions)
3. **Omni-Agent — AI Platform** — https://portfolio.truong51972.id.vn/projects/omni-agent/
4. **ATA — Agent Assurance & Award Evidence** — https://portfolio.truong51972.id.vn/projects/ata/
5. **GitHub** — https://github.com/truong51972

Verify links before saving. Preserve existing relevant Featured posts or award evidence. Do not create posts, upload unverified media, or link to private repositories.

## 10. Job preferences and out-of-scope fields

If the owner separately authorizes updating job preferences, prioritize AI Engineer, AI Quality Engineer, Applied AI Engineer and Generative AI Engineer; Machine Learning Engineer is a secondary option where relevant. Do not enable or disable Open to Work, change its audience, modify preferences or notify the network without explicit authorization.

Profile photo, banner, privacy, visibility, messaging, connection requests, posts and account/security settings are outside this refresh.

## 11. Reconciliation workflow

1. Read this guide and its referenced sources. Observe the signed-in profile and inspect each existing section, including expandable entries, verified credentials, recommendations, endorsed skills and existing associations.
2. Compare actual versus desired state. Classify each item as KEEP, UPDATE, ADD, REMOVE or BLOCKED. Match existing entries by stable identity (employer/title/dates, project identity, issuer/credential, award/event) rather than exact text alone.
3. Apply in this order: Profile → Experience → Skills → core Projects → Honors & Awards → Featured → Education → Certifications → supporting Projects. Use the supplied public copy. Only adapt formatting to fit UI constraints; report substantive truncation.
4. Prefer in-place updates and avoid duplicates. Remove only explicitly identified stale claims or confirmed duplicate content when doing so does not destroy verified credentials, valuable endorsements, recommendations or evidence. Preserve unknown entries and values. If deletion, replacement, or notification would be destructive or ambiguous, defer and report it.
5. For Skills, inspect current inventory and endorsements, select standardized autocomplete labels, add supported contextual associations and adjust top-skill order where available.
6. Observe → edit → save → re-observe each item or section. Skip already-compliant entries. Do not assert success solely from a click; confirm the saved state. Stop for login, MFA, CAPTCHA or other human-only verification and request handoff; do not bypass controls.
7. Use normal profile editing only. Do not publish a post, send messages, change privacy, or trigger a network announcement without permission. If an edit would notify the network and cannot be safely suppressed, defer it.

## 12. Acceptance criteria and final report

- [ ] Headline and About match the approved AI Engineer & AI Quality Engineer positioning.
- [ ] FPT Software employment history preserves the three verified positions and month-level chronology; project roles are not presented as new employment appointments.
- [ ] Oil and gas QA automation scope is included without identifying the client, internal project name or proprietary details.
- [ ] Core projects are distinct, with ATA and Flezi Polaris separately attributed; Omni-Agent is explicitly pre-production and APIT metrics retain their test scope and team attribution.
- [ ] Relevant skills use standardized labels where available, with correct contextual associations and no unnecessary loss of endorsements.
- [ ] Major awards, education and public Featured links are consistent with the evidence. Missing certificate/degree details are reported rather than guessed.
- [ ] No fabricated metrics, production claims, private URLs, duplicate records or unauthorized privacy/notification changes.
- [ ] Saved state is verified section by section; rerunning against a compliant profile requires no further changes.

Return a concise section-by-section report of KEEP/UPDATE/ADD/REMOVE/BLOCKED, including entries changed, preserved credentials/endorsements, skill mappings and associations, unresolved facts, skipped fields, and any remaining discrepancies. Separate verified changes from attempted or pending changes. Do not claim the profile is fully synchronized if blockers remain.
