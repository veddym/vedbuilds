import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/content/site";
import { loadOgFonts, ogStars } from "@/lib/og";

// The picture shown when the site's link is shared (LinkedIn, iMessage, Discord…)
export const alt = `${profile.name}: ${profile.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const subline = profile.subline.join("  ·  ");
const greeting = `Hi, I'm ${profile.nickname}`;

// Read once when this file loads (like the Next.js docs do for fonts), not on every visit
const photo = await readFile(join(process.cwd(), "public", profile.photo));

export default async function Image() {
  const fonts = await loadOgFonts({
    display: profile.name,
    italic: greeting,
    body: profile.tagline + subline + "vedbuilds",
  });
  const photoSrc = `data:image/png;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          background:
            "radial-gradient(ellipse 80% 70% at 50% 0%, #2a1656 0%, #120a26 45%, #07040f 100%)",
          color: "#f4f0ff",
          fontFamily: "Outfit",
        }}
      >
        {ogStars(size.width, size.height, 140).map((s, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: s.x,
              top: s.y,
              width: s.size,
              height: s.size,
              borderRadius: 999,
              background: `rgba(255,255,255,${s.alpha})`,
              boxShadow: s.size > 2 ? "0 0 8px rgba(196,181,253,0.9)" : "none",
            }}
          />
        ))}

        <div
          style={{
            display: "flex",
            padding: 4,
            borderRadius: 999,
            background: "linear-gradient(135deg, #a78bfa, #5b3aa8)",
            boxShadow: "0 0 50px rgba(167,139,250,0.45)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
          <img src={photoSrc} width={88} height={88} alt="" style={{ borderRadius: 999 }} />
        </div>

        <div style={{ marginTop: 26, fontFamily: "Fraunces", fontStyle: "italic", fontSize: 40, color: "#c4b5fd" }}>
          {greeting}
        </div>

        <div
          style={{
            marginTop: 8,
            paddingBottom: 12,
            fontFamily: "Fraunces",
            fontWeight: 500,
            fontSize: 88,
            lineHeight: 1.1,
            backgroundImage: "linear-gradient(180deg, #ffffff 30%, #c4b5fd 100%)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          {profile.name}
        </div>

        <div style={{ marginTop: 10, fontSize: 36, color: "rgba(244,240,255,0.92)" }}>{profile.tagline}</div>
        <div style={{ marginTop: 16, fontSize: 24, color: "#a99fc4" }}>{subline}</div>

        <div
          style={{
            position: "absolute",
            bottom: 34,
            right: 44,
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 24,
            color: "#c4b5fd",
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24">
            <path d="M12 2 C12 9 15 12 22 12 C15 12 12 15 12 22 C12 15 9 12 2 12 C9 12 12 9 12 2 Z" fill="#c4b5fd" />
          </svg>
          vedbuilds
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
