# Tran Quoc Truong — Portfolio & Resumes

Static Astro portfolio for an AI Engineer and AI Quality Engineer, with one unified recruiter-ready CV generated from shared facts.

Live site: https://portfolio.truong51972.id.vn/

Repository: https://github.com/truong51972/truong51972.github.io (GitHub Pages User Site).

## Development and validation

```bash
npm ci
uv sync --locked
npm run dev
```

Development generates the resumes before starting Astro. To run Astro's checks without building the site, use `npm run check`; its precheck step generates the required resume inputs, including on a fresh checkout.

Build and validate the full static site with:

```bash
npm run build
npm test
```

`npm run build` renders the unified CV, runs Astro's checks, and builds `dist/`. CI and GitHub Pages deployment run the same build and tests. Build CI additionally runs `npm run check` before the build to cover its clean-checkout entrypoint. PR builds also upload the PDFs and page PNG previews as the `recruiter-resumes` Actions artifact.

## CV authoring

- `Tran_Quoc_Truong_CV.yaml` is the **canonical shared factual catalog**, including identity, employment, education, achievements, skills, project evidence, design, and locale. It is no longer standalone RenderCV input.
- `cv/roles/*.yaml` contains the unified headline, two-sentence summary, display description, and ordered references to fact/highlight IDs. Edit common facts once in the catalog.
- `scripts/build_cvs.py` composes valid RenderCV inputs, rejects duplicate YAML keys and duplicate/unknown references, and stages all outputs before publishing them to `public/cv/`.
- After copying validated outputs, the builder removes obsolete files in its reserved `Tran_Quoc_Truong_*` filename namespace with `.pdf`, `.yaml`, `.html`, `.md`, `.typ`, or `.png` extensions. Current role files and legacy aliases are preserved; unrelated filenames are left alone.
- Generated outputs are **gitignored**, built locally and in CI, and copied into `dist/` for deployment. Do not author or commit generated PDFs, YAML, HTML, Markdown, Typst, or PNGs.
- `docs/reviews/issue-9/` contains frozen review screenshots from this migration, separate from live generated outputs; they are never build inputs.

Generate without building Astro:

```bash
uv run poe update-cv
# or
npm run render:cv
```

The unified CV combines AI engineering, agent evaluation, Agentic SDLC, backend delivery, QA automation and model engineering. Historical employment titles, dates, education and award ranks remain unchanged. See [cv/evidence.md](cv/evidence.md) for claim boundaries.

The builder validates non-empty artifacts, exactly two PDF pages, title and searchable headings. Tests cover factual invariants, selection references, static links and compatibility aliases. Visually inspect both pages after content edits. The social card is generated as a 1200 × 630 PNG at build time from `src/pages/images/social-card.png.ts`. The existing test command decodes built raster assets and validates the card dimensions and size.

## Public files and compatibility

`/cv/` provides one PDF preview and download: `/cv/Tran_Quoc_Truong_CV.pdf`, with sibling YAML, HTML, Markdown, Typst and page PNG files. Previous AI Engineer, general-purpose, Applied AI Engineer, AI Quality Engineer and Automation Tester filenames remain byte-identical aliases of the unified CV, including page previews. The root `/Tran_Quoc_Truong_CV.yaml` exports generated RenderCV input, not the master catalog.

## Project structure

```text
Tran_Quoc_Truong_CV.yaml  # Shared facts and RenderCV design
cv/roles/                # Unified selection
cv/evidence.md           # Content evidence and limitations
scripts/build_cvs.py     # Composition, rendering, output validation
tests/test_cvs.py        # Composition and built-site checks
public/cv/               # Generated outputs (ignored)
src/                     # Astro portfolio
dist/                    # Static deployment (ignored)
```

## Portfolio design workflow

Restore the project-scoped Impeccable skill with `npx skills install --agent codex --yes`. Use `PRODUCT.md` and `DESIGN.md` as the design context. Run `.agents/skills/impeccable/scripts/impeccable context` before design work and use its `shot` and `detect` commands against a local preview.
