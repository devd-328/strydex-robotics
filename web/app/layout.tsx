import type { Metadata, Viewport } from "next";
import { DM_Sans, JetBrains_Mono, Poppins } from "next/font/google";
import { Providers } from "@/components/Providers";
import { IMG } from "@/lib/content";
import "./globals.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-poppins", display: "swap" });
const dm = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-dm", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["500"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.strydex.tech"),
  title: "STRYDEX: AI Exoskeletons for Rehabilitation",
  description:
    "STRYDER-R is an AI-powered lower-limb exoskeleton that helps people with spinal cord injury, stroke, MS and brain injury walk again in rehab.",
  openGraph: {
    type: "website",
    siteName: "STRYDEX Robotics",
    title: "STRYDEX: Where Possible Begins",
    description: "An AI-powered exoskeleton that learns each patient's gait and helps them walk again.",
    images: [{ url: IMG.hero, width: 2752, alt: "A patient walking in the STRYDER-R exoskeleton" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#292C2F" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${poppins.variable} ${dm.variable} ${mono.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
