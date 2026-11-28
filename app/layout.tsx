import type { Metadata } from "next";
import { IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import { profile } from "@/content/profile";
import "./globals.css";

const plex = IBM_Plex_Sans({
  variable: "--font-plex",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "600", "700"],
});

const description = profile.headline;

export const metadata: Metadata = {
  title: `${profile.name} — backend-разработчик на Go`,
  description,
  openGraph: {
    title: profile.name,
    description,
    locale: "ru_RU",
    type: "profile",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${plex.variable} ${jetbrains.variable} antialiased`}>
      <body className="font-sans text-[17px] leading-relaxed">{children}</body>
    </html>
  );
}
