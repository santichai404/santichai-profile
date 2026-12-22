import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";
import { MotionProvider } from "@/components/motion/MotionProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Santichai Yarasit — Full Stack Developer",
  description:
    "Full Stack Developer with 5+ years of experience building web applications with React.js, Next.js, Node.js, and Express.js.",
  keywords: [
    "Santichai Yarasit",
    "Full Stack Developer",
    "Frontend Developer",
    "React",
    "Next.js",
    "Node.js",
    "Thailand",
  ],
  authors: [{ name: "Santichai Yarasit" }],
  openGraph: {
    title: "Santichai Yarasit — Full Stack Developer",
    description:
      "Full Stack Developer with 5+ years of experience building web applications.",
    type: "profile",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Santichai Yarasit — Full Stack Developer",
    description:
      "Full Stack Developer with 5+ years of experience building web applications.",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  telephone: profile.phoneHref,
  address: {
    "@type": "PostalAddress",
    addressLocality: profile.location,
  },
  alumniOf: "Suranaree University of Technology",
  sameAs: [profile.socials.github, profile.socials.linkedin],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
