import { cacheLife } from "next/cache";

// Shared bits for the link-preview image (the picture that shows up when
// someone pastes the site's link into LinkedIn, iMessage, Discord, etc.)

type OgFont = { name: string; data: ArrayBuffer; style: "normal" | "italic"; weight: 400 | 500 | 600 };

/**
 * Downloads a tiny copy of a Google font with just the letters we need.
 * Cached, so it runs once at build time instead of on every visit. If the download fails, the image still builds
 * with the default font instead of breaking the whole site.
 */
async function googleFont(family: string, text: string): Promise<ArrayBuffer | null> {
  "use cache";
  cacheLife("max");
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}`)
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    const res = await fetch(url);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export async function loadOgFonts(texts: { display: string; italic: string; body: string }) {
  const [display, italic, body] = await Promise.all([
    googleFont("Fraunces:opsz,wght,SOFT@144,500,100", texts.display),
    googleFont("Fraunces:ital,opsz,wght,SOFT@1,144,400,100", texts.italic),
    googleFont("Outfit:wght@400", texts.body),
  ]);
  const fonts: OgFont[] = [];
  if (display) fonts.push({ name: "Fraunces", data: display, style: "normal", weight: 500 });
  if (italic) fonts.push({ name: "Fraunces", data: italic, style: "italic", weight: 400 });
  if (body) fonts.push({ name: "Outfit", data: body, style: "normal", weight: 400 });
  return fonts;
}

/** The same little stars as the site, in fixed spots so the image never changes between builds. */
export function ogStars(width: number, height: number, count: number) {
  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  return Array.from({ length: count }, () => ({
    x: rand() * width,
    y: rand() * height,
    size: rand() < 0.12 ? 3 : rand() < 0.5 ? 2 : 1.4,
    alpha: 0.25 + rand() * 0.6,
  }));
}
