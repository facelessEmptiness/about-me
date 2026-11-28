import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { profile } from "@/content/profile";
import "./globals.css";

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "700"],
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
    <html lang="ru" className={`${jetbrains.variable} antialiased`}>
      <body className="font-mono text-[14px] leading-[1.6] sm:text-[15px]">{children}</body>
    </html>
  );
}
