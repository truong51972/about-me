import { getImage } from "astro:assets";
import gold from "../assets/awards/ivs-solution-day-2026-gold.jpg";
import hackathon from "../assets/awards/ivs-hackathon-2nd.jpg";
import presenting from "../assets/awards/presenting.jpg";
import { withBase } from "./paths";

const sources = {
  "images/ivs-solution-day-2026-gold.webp": gold,
  "images/ivs-hackathon-2nd.webp": hackathon,
  "images/presenting.webp": presenting
};

export async function awardImage(path: string) {
  const source = sources[path as keyof typeof sources];
  if (!source) return { src: withBase(path), width: undefined, height: undefined };
  const image = await getImage({ src: source, format: "webp", quality: 85 });
  return { src: image.src, width: source.width, height: source.height };
}
