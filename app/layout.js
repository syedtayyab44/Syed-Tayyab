import { Fira_Code } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const fira = Fira_Code({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata = {
  metadataBase: new URL("https://syed-tayyab.vercel.app"),
  title: "Syed Tayyab | Web Developer & AI Builder",
  description: "Portfolio of Syed Tayyab — freelance web developer building responsive websites, practical web products, and AI-assisted tools.",
  keywords: ["Syed Tayyab", "Web Developer", "Frontend Developer", "JavaScript", "React", "Python", "Shopify", "AI Projects"],
  authors: [{ name: "Syed Tayyab", url: "https://syed-tayyab.vercel.app" }],
  openGraph: {
    title: "Syed Tayyab | Web Developer & AI Builder",
    description: "Selected web development, software, and AI-assisted projects.",
    url: "https://syed-tayyab.vercel.app",
    siteName: "Syed Tayyab Portfolio",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={fira.variable}>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
