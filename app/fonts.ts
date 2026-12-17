import { Inter_Tight, Alexandria, IBM_Plex_Sans_Arabic, JetBrains_Mono } from "next/font/google";

export const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--f-mono", display: "swap" });

export const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--f-inter",
  display: "swap",
});

export const alexandria = Alexandria({
  subsets: ["arabic", "latin"],
  variable: "--f-alexandria",
  display: "swap",
});

export const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--f-plex-ar",
  display: "swap",
});

export const fontVars = [mono.variable, interTight.variable, alexandria.variable, plexArabic.variable].join(" ");
