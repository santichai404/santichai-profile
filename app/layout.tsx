import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>{children}</body>
    </html>
  );
}
