# Portfolio design system

<!-- impeccable:design-schema 1 -->

Use the visual language of an engineering portfolio. Give the candidate's role, operating problems, and strongest work a clear reading order. Preserve real screenshots, diagrams, and award photography at sizes where they can serve as evidence. Lead with the work and use bordered panels for distinct artifacts or grouped controls. Use rules, headings, and whitespace to separate consecutive stories.

## Typography and color

- Geist is self-hosted with Latin, Latin Extended, and Vietnamese subsets. Use the system mono stack for code and technical data.
- Use `.display-title` for page titles. It scales from 36 to 72 px with tight tracking and balanced wrapping. Body copy stays near 68 characters per line where the layout allows it.
- Use `--bg-base`, `--bg-surface`, and `--bg-subtle` for the canvas, panels, and inset content. Use `--text-primary`, `--text-secondary`, and `--text-muted` for reading hierarchy.
- Use `--brand-deep` for links and focus, `--brand-primary` with `--on-accent` for filled controls, and `--border-subtle` for section rules. Light pairs slate ink with a cool paper canvas and deep blue. Dark pairs a near-black canvas with pale text and a lighter blue.
- Use simple stroke icons with visible or accessible labels for actions. Keep status colors tied to a meaningful state.
- The Signature mark (a T with a square accent) is a quiet editorial identifier shared by the header and favicon. Keep it flat, on a transparent background, using the primary text and brand colors. The header follows the site theme; the favicon follows the browser color scheme. The name remains the primary identity.

## Layout and interaction

- `.site-shell` and `.case-study-shell` share an 80 rem width cap and 20–32 px fluid gutters. Start with one column. Use the case study evidence rail or split homepage grid from 1024 px when the content fits.
- Use `.measure` for prose and `.media-panel` for bounded evidence. Keep surfaces flat and let contrast, spacing, and media set the depth.
- Use `.btn-primary` for the main action and `.btn-secondary` for neighboring actions. Controls in the header are at least 44 px tall, with CV and email available at narrow widths.
- Light is the default. The header theme button announces its pressed state and stores the visitor's selection when browser storage is available. The same theme class drives tokens and Tailwind variants.
- Keep focus visible, offset anchor targets below the fixed header, and honor reduced motion for scroll, transitions, and shared media effects.

## Foundation review

The original desktop hero pushed Featured Work below the first screen. The 390 px header offered email and theme controls but no CV link. The revised shell gives the introduction more room, brings Featured Work into the first desktop viewport, and keeps CV access in the mobile header.

Impeccable's foundation scans found light-theme contrast failures on primary buttons and CV links. Both use the shared accent tokens.

The homepage leads with Omni-Agent's design decisions, followed by APIT, ATA / Flezi Polaris, and IQP in a list separated by rules. Recognition pairs the existing Flezi Polaris team photo with a short list of awards. The homepage portrait is the square WebP at `public/images/portrait-home.webp`. Award photos link to optimized evidence images generated from the original photographs; the originals remain under `src/assets/awards/`.
