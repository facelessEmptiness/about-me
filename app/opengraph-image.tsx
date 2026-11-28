import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/content/profile";

export const alt = `${profile.name}: ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Встроенный шрифт ImageResponse может не содержать кириллицу, поэтому подключаем TTF явно.
const fontDir = join(process.cwd(), "assets/fonts");

// Catppuccin Mocha, как на странице
const c = { base: "#1e1e2e", mantle: "#181825", text: "#cdd6f4", subtext: "#a6adc8", crust: "#11111b" };
const segments: [string, string][] = [
  ["nadir", "#f38ba8"],
  ["~/about-me", "#fab387"],
  ["go", "#a6e3a1"],
  ["open to: remote, internship", "#b4befe"],
];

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
          background: c.base,
          color: c.text,
          fontFamily: "JetBrains Mono",
        }}
      >
        <div
          style={{
            height: 56,
            background: c.mantle,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: c.subtext,
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          nadir@about-me: ~
        </div>
        <div style={{ display: "flex", flexDirection: "column", padding: "64px 72px" }}>
          <div style={{ display: "flex" }}>
            {segments.map(([label, color], i) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  background: color,
                  color: c.crust,
                  fontSize: 28,
                  fontWeight: 700,
                  padding: "6px 22px",
                  borderTopLeftRadius: i === 0 ? 999 : 0,
                  borderBottomLeftRadius: i === 0 ? 999 : 0,
                  borderTopRightRadius: i === segments.length - 1 ? 999 : 0,
                  borderBottomRightRadius: i === segments.length - 1 ? 999 : 0,
                }}
              >
                {label}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 34, marginTop: 18 }}>
            <span style={{ color: "#cba6f7", fontWeight: 700 }}>❯</span>&nbsp;whoami
          </div>
          <div style={{ fontSize: 80, fontWeight: 700, marginTop: 40, color: "#b4befe" }}>{profile.name}</div>
          <div style={{ fontSize: 34, marginTop: 16, maxWidth: 1000, lineHeight: 1.4 }}>{profile.headline}</div>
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
