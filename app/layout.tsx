import type { Metadata, Viewport } from "next";
import { Inter_Tight, Instrument_Serif } from "next/font/google";
import "@/styles/globals.css";

const sans = Inter_Tight({ subsets: ["latin", "vietnamese"], variable: "--font-inter-tight", display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const description =
  "Creative design portfolio of Trinh Thien Huu — applicant to the Department of Commercial Design, National Taichung University of Science and Technology (NTCUST).";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: { default: "Trinh Thien Huu — Creative Design Portfolio", template: "%s — Trinh Thien Huu" },
  description,
  authors: [{ name: "Trinh Thien Huu" }],
  keywords: ["Trinh Thien Huu", "portfolio", "commercial design", "graphic design", "NTCUST"],
  openGraph: {
    type: "website",
    title: "Trinh Thien Huu — Creative Design Portfolio",
    description,
    images: [{ url: "/images/city-games-plus.jpg", width: 2400, height: 1152 }],
  },
};

export const viewport: Viewport = { themeColor: "#f3efe6" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
