/**
 * Hero — "The Wall": every real project, tilted in 3D behind the message.
 * Thumbnails live in /public/wall/<project id>.webp (640×400, generated from
 * /public/work). Adding a project to projects.ts + a thumbnail adds it here.
 */
import type { Lang } from "./copy";

type L = Record<Lang, string>;

export const hero = {
  ar: {
    latest: "آخر إطلاق",
    line1: "نحوّل الزوّار",
    line2a: "إلى",
    line2b: "طلبات.",
    sub: "متاجر Shopify وسلة، مواقع WordPress، وأنظمة Next.js — كود مكتوب يدويًا لعلامتك. وخلفك الآن أكثر من 18 مشروعًا منشورًا في مصر والسعودية وبريطانيا.",
    cta: "احجز مكالمة 15 دقيقة",
    work: "شاهد الأعمال",
    proof: [
      { n: "+18", l: "مشروع منشور" },
      { n: "3", l: "دول" },
      { n: "24س", l: "أقصى وقت للرد" },
    ],
    hint: "مرّر الماوس على أي مشروع خلفك",
  },
  en: {
    latest: "Latest launch",
    line1: "Turning visitors",
    line2a: "into",
    line2b: "orders.",
    sub: "Shopify and Salla stores, WordPress sites and Next.js systems — hand-written code for your brand. Behind you right now: 18+ live projects across Egypt, Saudi Arabia and the UK.",
    cta: "Book a 15-min call",
    work: "See the work",
    proof: [
      { n: "18+", l: "live projects" },
      { n: "3", l: "countries" },
      { n: "24h", l: "max reply time" },
    ],
    hint: "Hover any project behind you",
  },
} satisfies Record<Lang, unknown>;

export const platformName: Record<string, L> = {
  shopify: { ar: "Shopify", en: "Shopify" },
  salla: { ar: "سلة", en: "Salla" },
  wordpress: { ar: "WordPress", en: "WordPress" },
  custom: { ar: "Next.js", en: "Next.js" },
};
