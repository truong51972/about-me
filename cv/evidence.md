# Resume evidence review — 2026-11-10

The shared catalog retains factual identity, contact, employment, education, and award ranks from audited main (`82b8adb`). Role overlays select existing evidence; they do not create new employment histories.

- **Vehicle Detection:** checked the [current README](https://github.com/truong51972/vehicle-detection/blob/main/README.md) and [v0](https://github.com/truong51972/vehicle-detection/blob/main/notebooks/experiments/v0/README.md), [v1](https://github.com/truong51972/vehicle-detection/blob/main/notebooks/experiments/v1/README.md), [v2](https://github.com/truong51972/vehicle-detection/blob/main/notebooks/experiments/v2/README.md), and [v3](https://github.com/truong51972/vehicle-detection/blob/main/notebooks/experiments/v3/README.md) experiment READMEs. Current work uses full fine-tuning, frozen group-separated splits, calibration selection, development evaluation, and a sealed final holdout. Historical frozen-backbone numbers are not current full-fine-tuning results. Run artifacts are gitignored and unavailable here, so the CV makes no AP, speed, or final-holdout improvement claim.
- **APIT:** checked `public/docs/apit-capstone.pdf`, sections 4.2.1 and 6 (PDF text pp. 30–31). The full dataset has 1,258 samples; it is not a 1,258-item evaluation set. The reported test macro-F1 is 0.655 versus 0.463 for fine-tuned Llama-3.2-3B, a relative +41.5%. This is a structured-generation test result, not production improvement. Existing serving and hybrid-evaluation descriptions remain consistent with the audited case study.
- **Self-driving research:** retained sole authorship, YOLOv8 perception, lane segmentation, PID control, Unity simulation, and Second Prize from the existing portfolio and paper. No simulation timing or score is promoted into these CVs.
- **Banking QA:** retained demonstrated API, SQL/database, regression, stress-test, and cross-platform automation scope. No independently reviewable basis for the historical ~70% reduction, 20 person-months, 1,500 SQL lines, or all-endpoints scope was available. Those figures were removed from the resume catalog and matching portfolio text. Client names, private repository links, and internal endpoints remain excluded.
- **Omni-Agent / Agent Assurance:** aligned with the audited implementation descriptions in `src/pages/projects/omni-agent.astro` and `ata.astro`: independently developed and pre-production, versioned Scenarios, qualified Runs, trace evidence, and explicit pass/fail/inconclusive gates. Complete release-decision governance remains future work. The 33→6 actions (4 for demo) claim is bounded to a controlled Playwright fixture; it is not a production activation metric.
- **IQP:** retained high-level enterprise retrieval, code intelligence, MCP, and backend delivery evidence without private source links or client details.

Unused e-commerce and language facts remain in the catalog for future selection. No role adds professional computer-vision work at FPT or changes actual position titles. The Automation Tester role retains Playwright, Cypress, and Katalon in demonstrated skills; individual project bullets name only tools supported by that project's existing evidence.

## FSoft baseline for issue #16

[PR #20](https://github.com/truong51972/about-me/pull/20) records the owner-approved dates at month precision. The FSA internship ran Sep–Dec 2024, IVS employment started in Dec 2024, banking migration testing began in Jan 2025, and the AI Engineer title began in Dec 2026. Confirm the exact transition day and any separate formal appointment before changing the employment chronology. The owner confirms both AI Engineer and AI Quality Engineer as recognized roles; Flezi Polaris involved both roles. This is project-role evidence, not a new employment date.

The banking estimates of ~70% and 120 person-months require owner confirmation of the figures, measurement scope, and publication permission. The website and resumes omit both estimates and make no claim that the pre-sales proof of concept secured a contract.

## CV content and evidence refresh — 2026-12-09

- IQP's existing portfolio case study documents Qdrant, hybrid retrieval, workspace-scoped services, asynchronous indexing and MCP. Move the technical evidence into IVS experience rather than duplicating the featured case. Keep pgvector for the independently developed Omni-Agent implementation.
- ATA means Agent Test Agent; the existing ATA case study confirms its trace-based testing and evaluation purpose. Keep individual engine ownership distinct from the Nova4Test award and later Flezi Polaris team work.
- Banking automation: the existing portfolio case lists Katalon Studio and Appium, the cross-platform pre-sales proof of concept, and API/SQL regression scope. Do not attach unverified Postman or JMeter claims to a particular engagement.
- Oil & Gas QA automation: owner-provided career/project history confirms Jun–Dec 2026 QA automation, Cypress-to-Playwright migration, Page Objects, readiness checks, test-owned cleanup and CI/CD. Keep client identity, project identifiers and internal details out of all public materials; no additional outcome or metric is claimed.
- APIT: preserve team attribution, the 129 held-out samples and token-level macro-F1 comparison; explicitly identify structured API test generation. The case study confirms individual architecture and performance optimization work.
- Retain the previously audited employment dates and degree wording; the CV uses neutral month-level title history and splits existing education labels into degree and area for rendering. The official degree expansion should be confirmed before changing it.

## Unified CV — 2026-12-14

- Consolidate the former role selections into one CV, with job-specific positioning handled in cover letters. Historical title dates remain unchanged; IQP, ATA and Flezi Polaris dates reflect project work, not employment appointments.
- Coding Kit: [public repository](https://github.com/truong51972/coding-kit) documents Agentic SDLC, context management, REFLECT hooks, mechanical enforcement and reusable agent skills. Describe workflow integration rather than claiming ownership of a core coding-agent runtime or measured delivery savings.
- Oil & Gas QA Automation: owner-provided internal CV supports Python-based regression recovery, selective reruns, evidence preservation, Azure DevOps reporting and Copilot-based agentic workflows. Use only domain labels in public materials; no client or internal project identifiers.
- APIT metrics are team results; Omni-Agent remains independently developed and pre-production. Preserve the audited award ranks and education wording.
