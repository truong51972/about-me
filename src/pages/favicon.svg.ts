import type { APIRoute } from "astro";
import { signature } from "../lib/signature";

export const prerender = true;

export const GET: APIRoute = () => {
  const { viewBox, letter, strokeWidth, dot } = signature;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">
  <style>
    .ink { stroke: #0f172a; }
    .accent { fill: #0369a1; }
    @media (prefers-color-scheme: dark) {
      .ink { stroke: #f8fafc; }
      .accent { fill: #38bdf8; }
    }
  </style>
  <path class="ink" d="${letter}" stroke-width="${strokeWidth}" fill="none"/>
  <rect class="accent" x="${dot.x}" y="${dot.y}" width="${dot.width}" height="${dot.height}"/>
</svg>`;
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml; charset=utf-8" } });
};
