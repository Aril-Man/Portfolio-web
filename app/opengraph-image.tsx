import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile, ui } from "@/lib/data";

// Link preview card for WhatsApp, LinkedIn, X, etc. Rendered once at build time.
export const alt = `${profile.fullName} — ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));

export default async function Image() {
  const [regular, bold] = await Promise.all([font("Outfit-Regular.ttf"), font("Outfit-Bold.ttf")]);

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", padding: 56, background: "#FFF3EA", fontFamily: "Outfit" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            height: "100%",
            padding: "52px 64px",
            background: "#FFFFFF",
            border: "3px solid #111111",
            borderRadius: 28,
            boxShadow: "10px 10px 0 #111111",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", fontSize: 44, fontWeight: 700, color: "#111111" }}>
            AF<span style={{ color: "#F26B1F" }}>.</span>
          </div>
          <div style={{ display: "flex", marginTop: "auto", fontSize: 28, color: "#F26B1F", fontWeight: 700 }}>
            {profile.headline}
          </div>
          <div style={{ display: "flex", marginTop: 8, fontSize: 76, fontWeight: 700, color: "#111111", letterSpacing: -2 }}>
            {profile.fullName}
          </div>
          <div style={{ display: "flex", marginTop: 16, fontSize: 30, lineHeight: 1.4, color: "#555555", maxWidth: 900 }}>
            {ui.heroText.en}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Outfit", data: regular, weight: 400, style: "normal" },
        { name: "Outfit", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
