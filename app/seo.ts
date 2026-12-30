import type { Metadata, Viewport } from "next";
import { copy, contact, type Lang } from "@/content/copy";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://mostafahamdidev.vercel.app").replace(/\/$/, "");

export const viewport: Viewport = {
  themeColor: "#F5F9FA",
  width: "device-width",
  initialScale: 1,
};

export function buildMetadata(lang: Lang): Metadata {
  const t = copy[lang].meta;
  const path = lang === "ar" ? "/" : "/en";
  return {
    metadataBase: new URL(siteUrl),
    title: { absolute: t.title },
    description: t.description,
    authors: [{ name: "Mostafa Hamdi" }],
    creator: "Mostafa Hamdi",
    manifest: "/manifest.json",
    icons: {
      icon: [
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
      ],
      apple: "/favicon-192x192.png",
    },
    alternates: { canonical: path, languages: { ar: "/", en: "/en" } },
    openGraph: {
      type: "website",
      url: `${siteUrl}${path}`,
      siteName: "Mostafa Hamdi",
      locale: lang === "ar" ? "ar_EG" : "en_US",
      title: t.title,
      description: t.description,
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title: t.title, description: t.description, images: ["/og-image.png"] },
  };
}

export function jsonLd(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Mostafa Hamdi",
    description: copy[lang].meta.description,
    url: `${siteUrl}${lang === "ar" ? "/" : "/en"}`,
    image: `${siteUrl}/og-image.png`,
    email: contact.email,
    telephone: "+201207715484",
    jobTitle: "Software Developer, SEO & Marketing",
    alumniOf: "Tanta University",
    address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
    sameAs: contact.socials.map((s) => s.href),
  };
}
