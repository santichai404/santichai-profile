import "../globals.css";
import { Document } from "@/components/Document";
import { siteMetadata } from "@/lib/metadata";

export const metadata = siteMetadata("en");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <Document locale="en">{children}</Document>;
}
