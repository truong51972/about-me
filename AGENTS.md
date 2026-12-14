# AGENTS.md

## Scope

These rules apply to the portfolio and especially to CV-related changes in this repository.

## CV source of truth

- `Tran_Quoc_Truong_CV.yaml` is the shared factual catalog and design source of truth. It is composed with the unified selection in `cv/roles/` by `scripts/build_cvs.py`; it is not a standalone RenderCV input.
- Edit facts once in the catalog, reference stable entry/highlight IDs in role overlays, and never override identity, historical job titles, dates, employers, education, or award ranks per role.
- The public `/Tran_Quoc_Truong_CV.yaml` export is generated RenderCV input for the unified AI Engineer CV, not the master catalog.
- Generated files in `public/cv/` are ignored and built locally and in CI; never hand-edit or commit them. Publish only the canonical `Tran_Quoc_Truong_CV` artifact set; do not generate role-specific aliases or compatibility redirects. Retain the canonical `/cv/` and root YAML endpoints.
- After changing the CV source, regenerate with `uv run poe update-cv` or validate with `npm run build`.

## CV strategy

Treat the CV as an index of the strongest evidence, not a database of every tool or project.

Position the profile as an AI Engineer and AI Quality Engineer with solution architecture, Python backend, and AI assurance strengths. Start from real business or operational problems, show system/solution design, then use implementation details as evidence rather than as the primary identity.

- Keep one stable portfolio-wide professional identity ("AI Engineer & AI Quality Engineer"). Maintain one unified AI Engineer CV, covering agentic AI, evaluation, quality engineering, model engineering and Agentic SDLC. Never rewrite historical job titles.
- Tailor applications through the cover letter; keep one evidence-backed CV.
- Prefer concrete accomplishments and delivered capabilities over technology inventories. Apply value-first, solution-oriented, judgment-driven, ownership-driven, evidence-backed positioning; use metrics when meaningful, not by quota.
- A technology mentioned in a real project or experience bullet is stronger evidence than a long skills list.
- Do not add a skill, metric, award, responsibility, or production claim unless it is backed by real work.
- Never fabricate metrics to make a bullet look stronger.

## Portfolio positioning

The portfolio and CV must tell the same story, but they do not need identical detail.

- Use consistent English for public-facing copy, headings, badges, award labels, captions and generated CV text. Avoid redundant bilingual translations such as Vietnamese parentheticals in English award labels. Preserve verified proper names, official event/product identities, award ranks and original evidence; do not alter source photos or documents merely because they contain another language.

- Lead with real business or operational problems and desired outcomes.
- Show solution/system architecture and key trade-offs before implementation detail.
- Use technologies, frameworks, and low-level implementation as evidence of delivery capability.
- Portfolio case studies may go deeper than the CV, but should preserve the same problem → architecture → delivery → evaluation/reliability narrative. Make the important decision, alternative and trade-off explicit where supported. Do not retroactively invent decision history. Use concise evidence and scope notes within case studies; avoid a separate self-verification marketing page.
- Keep headline, summary, achievements, project outcomes, and major skill claims consistent across `Tran_Quoc_Truong_CV.yaml` and `src/data/profile.ts`.
- When the CV is intentionally more selective (for example, fewer awards or projects), the portfolio may retain broader evidence without contradicting the CV.

## Bullet quality

Prefer bullets that follow:

`Action / ownership -> problem and solution value -> delivered capability or evidenced outcome`

Value-first is a content priority, not a mandatory sentence order. Keep CV bullets action-oriented and scannable; use case studies for deeper problem framing and alternatives. Distinguish intended value, delivered capability, observed outcome and validated impact. Never promote a capability or controlled fixture into production adoption or business impact.

Guidelines:

- Keep bullets concise, ideally one to two rendered lines.
- Include quantitative evidence only when it meets all five criteria: relevance to the claim, validity of the method, significance to the reader, verifiability of the source and attribution (individual/team and environment). Counts may describe scope without being achievements. Do not invent proxy metrics, impose metric quotas or create artificial benchmarks for resume presentation.
- Match evidence to the claim rather than ranking metrics above artifacts. Architecture and decisions support design claims; working software supports capability; controlled tests support the specific behaviors tested; adoption or impact requires corresponding observed evidence. Label evidence accessibility and limitations. A passing fixture does not validate failure handling, and an evaluator design does not establish calibration.
- Use implementation detail when it proves capability; omit low-signal internals.
- Avoid repeating the same capability across Experience, Projects, and Achievements.

## Summary writing rules — solution-first

The Summary must position the candidate as an **AI Engineer or AI Quality Engineer who solves problems through solution architecture, hands-on delivery, and evidence-backed validation**, not as a framework implementer or someone claiming the formal title of Solution Architect.

- Use roughly **two concise sentences**, with the first about the **business/operational problems and intended value**, and the second about **solution architecture, engineering ownership, and delivery/quality validation**.
- Prefer the narrative **problem / desired outcome → architectural decisions and trade-offs → implementation ownership → evaluation and reliability**. Specific supported problem areas include enterprise knowledge access, intelligent automation, and AI agent reliability.
- Describe engineering work as evidence of solving a problem; avoid leading with a list of technologies, model names, frameworks, domains alone, or generic phrases such as "experienced in Python backend systems".
- Balance **solution design** and **hands-on engineering**. Do not imply a formal Solution Architect job title, enterprise-wide architecture authority, or production maturity beyond verified experience.
- Keep skill keywords and stack inventories in Skills, Experience, and Projects. Keep measured achievements and award names in their appropriate sections unless they are essential for differentiating the profile.
- Preserve this meaning consistently in the canonical CV (`Tran_Quoc_Truong_CV.yaml`), portfolio (`src/data/profile.ts`), and LinkedIn guide (`linkedin-profile.md`), while allowing first-person wording on LinkedIn.

## Section responsibilities

- **Summary:** follow the solution-first rules above, in about two sentences; lead with the problems solved, then architecture/ownership through delivery and validation. Never degrade into implementation-first skill inventory.
- **Technical Skills:** keep only high-signal, demonstrated keywords useful for ATS and human scanning.
- **Experience (value-oriented):** synthesize responsibilities and contributions by capability, business problem and evidenced engineering value. Lead with outcomes enabled, scope and ownership; do not enumerate projects or repeat case-study implementation inventories. Prefer a few distinct, concise bullets over one bullet per project. Describe qualitative value where measured impact is unavailable; never invent production outcomes or metrics.
- **Featured Projects (evidence-oriented):** demonstrate how distinct capabilities were implemented and evaluated, with product names, architecture, trade-offs and verified technical evidence. Retain product identity in case studies even if omitted from Experience. Do not repeat the same narrative or list of technologies across sections.
- **Achievements:** show recognition, exact official award names, ranks and product/team attribution. Keep relevant recognitions concise; use additional awards only when they add distinct evidence and fit the two-page layout.

Each featured project should answer a distinct hiring question. If two projects prove essentially the same capability, prefer removing or shortening the weaker one before expanding the CV.

Exclude Agent Exec Gateway (AEG, `agent-exec-gateway`) from public portfolio case studies, project lists, CV variants and LinkedIn profile copy. Treat it as supporting developer infrastructure rather than standalone hiring evidence. Do not reintroduce it through generated or automatically discovered project lists. Retain independently demonstrated skills such as MCP, tool calling, agent orchestration and legitimate gateway references in other projects (for example, LiteLLM). Revisit this exclusion only with explicit owner approval and distinct, verified impact.

For confidential client engagements, use a domain-level label (for example, oil and gas QA automation) in all public materials. Do not publish client names, internal project names or acronyms, including in source keys, documentation, generated resumes, or review snapshots. Preserve verified responsibilities and technologies without exposing proprietary details.

Do not hyperlink project names in the CV when the underlying work is private, proprietary, or primarily represented by a private repository. The top-level portfolio URL is sufficient navigation. Portfolio case-study pages may still link internally when appropriate.

## Skills taxonomy

Keep skills grouped by capability rather than by arbitrary tool category. Current preferred groups are:

1. AI & Agentic Systems
2. AI Assurance & LLM Evaluation
3. Agentic SDLC & Developer Tooling
4. Backend Engineering
5. ML, Vision & Model Serving
6. Test Automation & Quality Engineering
7. Cloud, Infrastructure & Delivery

Keep hands-on automation frameworks (Playwright, Cypress, Katalon Studio, Postman) visible; AI positioning does not require obscuring real quality engineering experience.

Do not keyword-stuff these groups. Generic tools such as Git or REST should only remain when they add hiring signal.

## Employer and awards accuracy

- List **FPT Software** as the employer for both full-time work (Dec 2024–present) and the internship (Sep–Dec 2024). Omit internal business-unit names from public job titles and employment descriptions; retain actual role names and dates.
- Preserve verified product and official award names, including IVS event names. Omit hackathon team names from primary public copy while retaining team attribution and original evidence.
- Present FPT Software as a company-level career progression on the website; retain distinct official appointments in the generated CV and LinkedIn guide. Represent each verified employment appointment as a separate experience entry; keep dates in date fields, not in job-title text. For a newly appointed AI Engineer, prioritize verified AI engineering and AI quality contributions across the employer tenure, including earlier project roles, with a prominent scope note and original project dates in supporting evidence. Do not imply that earlier contributions occurred after the formal appointment. Keep QA automation and AI-assisted QA under the actual testing responsibilities; building AI systems and using AI for testing are different capabilities.
- Use a full-width institution heading and degree/area text below it in the PDF education template; do not place full degree names in a narrow degree column.
- Tenure at FPT Software starts in Sep 2024 and includes the internship; never claim that the whole period was full-time employment.
- The IVS Hackathon 2026 result is **2nd Runner-up (3rd Place)**, not 2nd Place. Flezi Polaris later earned the Golden Solution Prize (1st Place) at IVS Solution Day 2.0 2026.
- State the maturity of independently developed Omni-Agent honestly as active development/pre-production. Do not conflate this with enterprise production delivery.

## Tailoring for a job

When adapting the CV for a role:

1. Extract the small set of core capabilities the role actually evaluates.
2. Map each capability to existing evidence in Experience or Projects.
3. Reorder or tighten bullets so the strongest evidence is easy to scan.
4. Add a missing keyword only when the underlying experience is real.
5. Do not transform the base CV into a job-specific technology checklist.

The generic CV should remain reusable across AI Engineer, Applied AI Engineer, AI Platform Engineer, Product Engineer, and Python/backend-oriented AI roles. Keep agent assurance, LLM evaluation and testing visible alongside AI engineering. Explain role-specific fit in cover letters.

## Length and density

- Target two pages for the current profile; do not compress to one page at the cost of relevant evidence or readability.
- Do not allow a low-signal spill page. Optional sections such as Languages may remain when they fit naturally inside the two-page layout, but should be removed before allowing a third page.
- Prefer deleting low-signal or redundant content before shrinking typography or adding dense tool lists.
- Portfolio pages and GitHub repositories should carry deep implementation detail that does not belong in the CV.

## Validation

Before merging a CV change:

- Run the lightweight Vietnamese-diacritic guard against all built HTML pages and generated CV Markdown, YAML and searchable PDF text. Normalize Unicode before matching. Do not scan original evidence images or documents; this is a character-level regression check, not a language detector. If a verified proper name requires accented spelling, use a narrowly scoped exception rather than weakening the guard.

- Check that claims are internally consistent across CV and portfolio.
- Check for duplicated narratives across Experience, Featured Projects and Achievements. Preserve exact chronology, individual/team attribution, project identity and confidentiality in supporting evidence.
- Synchronize Experience copy and scope notes across the canonical CV, portfolio homepage, CV page and LinkedIn guide. Version generated CV links with the build artifact revision while retaining canonical paths; verify the deployed version, not just a successful build.
- Check that generated output remains readable and within the intended page count.
- Run `npm run build` when the environment supports it; this regenerates PDF/HTML/Markdown/Typst CV outputs from the YAML source.
- Inspect the generated PDF for a two-page layout, hyphenation, and accurate employer/award text before merging.
- Inspect the unified PDF and run `npm test` after `npm run build`; the builder fails on invalid references, output collisions, missing artifacts, wrong PDF titles, non-searchable headings, or a page count other than two.
