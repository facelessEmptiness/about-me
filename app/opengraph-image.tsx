import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/content/profile";

export const alt = `${profile.name}: ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Встроенный шрифт ImageResponse может не содержать кириллицу, поэтому подключаем TTF явно.
const fontDir = join(process.cwd(), "assets/fonts");

export default async function Image() {
  const [regular, bold] = await Promise.all([
    readFile(join(fontDir, "JetBrainsMono-Regular.ttf")),
    readFile(join(fontDir, "JetBrainsMono-Bold.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0c0f0c",
          border: "2px solid #2ea043",
          color: "#d6dccf",
          fontFamily: "JetBrains Mono",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#7d8590" }}>
          HTTP/1.1&nbsp;<span style={{ color: "#4ade80", fontWeight: 700 }}>200 OK</span>
        </div>
        {profile.httpHeaders
          .filter(([key]) => key === "X-Open-To")
          .map(([key, value]) => (
            <div key={key} style={{ display: "flex", fontSize: 30, marginTop: 8 }}>
              <span style={{ color: "#56b6c2" }}>{key}:</span>&nbsp;{value}
            </div>
          ))}
        <div style={{ fontSize: 84, fontWeight: 700, marginTop: 56, color: "#4ade80" }}>{profile.name}</div>
        <div style={{ fontSize: 36, marginTop: 20, color: "#d6dccf", maxWidth: 980, lineHeight: 1.35 }}>
          {profile.headline}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "JetBrains Mono", data: regular, weight: 400, style: "normal" },
        { name: "JetBrains Mono", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
