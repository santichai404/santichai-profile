import { Noto_Sans_Thai } from "next/font/google";
import "../../globals.css";
import { Document } from "@/components/Document";
import { siteMetadata } from "@/lib/metadata";

// Inter has no Thai letters. Loaded here so the English page never pays for it.
const thai = Noto_Sans_Thai({
  subsets: ["thai"],
  variable: "--font-thai",
  display: "swap",
});

export const metadata = siteMetadata("th");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <Document locale="th" className={thai.variable}>
      {children}
    </Document>
  );
}
