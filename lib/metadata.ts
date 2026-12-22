import type { Metadata } from "next";
import { localePaths, type Locale } from "@/data/content";
import { profile } from "@/data/profile";

const descriptions: Record<Locale, string> = {
  en: "Full Stack Developer with 5+ years of experience building web applications with React.js, Next.js, Node.js, and Express.js.",
  th: "Full Stack Developer ประสบการณ์กว่า 5 ปี พัฒนาเว็บแอปพลิเคชันด้วย React.js, Next.js, Node.js และ Express.js",
};

export function siteMetadata(locale: Locale): Metadata {
  const title = `${profile.name} — ${profile.role}`;
  const description = descriptions[locale];
  return {
    metadataBase: new URL("https://santichai-profile.vercel.app"),
    title,
    description,
    keywords: [
      profile.name,
      "Full Stack Developer",
      "Frontend Developer",
      "React",
      "Next.js",
      "Node.js",
      "Thailand",
    ],
    authors: [{ name: profile.name }],
    alternates: {
      canonical: localePaths[locale],
      languages: { ...localePaths, "x-default": localePaths.en },
    },
    openGraph: {
      title,
      description,
      type: "profile",
      url: localePaths[locale],
      locale: locale === "th" ? "th_TH" : "en_US",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
