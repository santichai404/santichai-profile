import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";
import { profile } from "@/data/profile";
import { content, type Locale } from "@/data/content";
import { MotionProvider } from "./motion/MotionProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: content.th.profile.name,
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

/** The html shell shared by the root layout of each language. */
export function Document({
  locale,
  className,
  children,
}: {
  locale: Locale;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <html lang={locale} className={cn(inter.variable, className)}>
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
