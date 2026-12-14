import type { APIRoute } from "astro";
import sharp from "sharp";
import { site } from "../../data/profile";
import { signature } from "../../lib/signature";

export const prerender = true;

const xml = (value: string) => value.replace(/[&<>"']/g, (character) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[character]!)
);

export const GET: APIRoute = async () => {
  const { letter, strokeWidth, dot } = signature;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#f8fafc"/>
    <rect width="16" height="630" fill="#0369a1"/>
    <g transform="translate(72 62)">
      <path d="${letter}" stroke="#0f172a" stroke-width="${strokeWidth}" fill="none"/>
      <rect x="${dot.x}" y="${dot.y}" width="${dot.width}" height="${dot.height}" fill="#0369a1"/>
    </g>
    <g font-family="DejaVu Sans, sans-serif">
      <text x="176" y="112" font-size="23" font-weight="600" fill="#475569" letter-spacing="3">ENGINEERING PORTFOLIO</text>
      <text x="96" y="244" font-size="70" font-weight="700" fill="#0f172a">${xml(site.name)}</text>
      <text x="96" y="317" font-size="38" font-weight="600" fill="#075985">${xml(site.role)}</text>
      <path d="M96 362H1104" stroke="#cbd5e1" stroke-width="2"/>
      <text x="96" y="419" font-size="30" fill="#334155">Agentic AI · AI Assurance · Agentic SDLC</text>
      <text x="96" y="465" font-size="26" fill="#475569">Solution design, hands-on delivery and evidence-backed validation.</text>
      <text x="96" y="565" font-size="25" fill="#075985">portfolio.truong51972.id.vn</text>
    </g>
  </svg>`;
  const png = await sharp(new TextEncoder().encode(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" }
  });
};
