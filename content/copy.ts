import type { Platform } from "./projects";

export type Lang = "ar" | "en";

export const contact = {
  whatsapp: "201207715484",
  phoneDisplay: "+20 120 771 5484",
  email: "mostafa.hamdi.dev@gmail.com",
  cv: "/Mostafa-Hamdi-CV.pdf",
  formEndpoint:
    "https://script.google.com/macros/s/AKfycbwHPBPo4NIhk7oj3Q1dBulwouKY9j6yqfd3wpWwkjk9PqnGXajKiESah14-ZquqgBrnSA/exec",
  socials: [
    { name: "LinkedIn", href: "https://www.linkedin.com/in/mostafa-hamdi/" },
    { name: "Instagram", href: "https://www.instagram.com/mostafahamdi.web/" },
    { name: "TikTok", href: "https://www.tiktok.com/@eng.mostafa.hamdi" },
    { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61591766296389" },
  ],
};

export const waLink = (text: string) => `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;

export interface Copy {
  meta: { title: string; description: string };
  wa: string;
  nav: {
    work: string;
    about: string;
    now: string;
    contact: string;
    cta: string;
    lang: string;
    langHref: string;
    menu: string;
    close: string;
    sections: Record<"top" | "work" | "about" | "now" | "contact", string>;
    preview: { work: string; workCta: string; about: string; now: string; contactTitle: string; contactSub: string; contactMsg: string; contactCta: string };
  };
  hero: {
    im: string;
    name: string;
    role: string;
    follow: string;
    /** The three things I do, with one line each. */
    does: { t: string; d: string }[];
    work: string;
    talk: string;
    badge: string;
    /** Pills around the laptop. Each one puts a project on its screen. */
    skillsT: string;
    skills: { n: string; p: string }[];
  };
  strip: string;
  marquee: string[];
  work: {
    title: string;
    accent: string;
    sub: string;
    all: string;
    filters: Record<"all" | Platform, string>;
    visit: string;
    private: string;
    more: string;
    less: string;
  };
  about: {
    title: string;
    accent: string;
    text: string;
    cv: string;
    drag: string;
    stickers: string[];
    steps: { y: string; t: string; at: string }[];
  };
  now: {
    title: string;
    cairo: string;
    day: string;
    night: string;
    learnT: string;
    learn: string[];
    teachT: string;
    teach: string;
  };
  talk: {
    title: string;
    sub: string;
    name: string;
    namePh: string;
    phone: string;
    phonePh: string;
    email: string;
    emailPh: string;
    msg: string;
    msgPh: string;
    send: string;
    sending: string;
    sentT: string;
    sentS: string;
    again: string;
    error: string;
    errs: { name: string; phone: string; email: string };
  };
  footer: Record<
    "big" | "lead" | "shut" | "made" | "lift" | "floor" | "ground" | "going" | "chat" | "cv" | "whatsapp" | "rights" | "nav",
    string
  >;
}

const ar: Copy = {
  meta: {
    title: "مصطفى حمدي | سوفت وير وسيو وماركتنج",
    description: "أنا مصطفى حمدي، ببني مواقع ومتاجر وأنظمة بـ Next.js وWordPress وShopify، وبشتغل سيو وماركتنج. هنا شغلي وحكايتي وإزاي توصلني.",
  },
  wa: "أهلًا مصطفى، شفت البورتفوليو بتاعك وحبيت أكلمك.",
  nav: {
    work: "شغلي",
    about: "مين أنا",
    now: "دلوقتي",
    contact: "كلّمني",
    cta: "قولّي أهلًا",
    lang: "EN",
    langHref: "/en",
    menu: "القائمة",
    close: "إغلاق",
    sections: { top: "الرئيسية", work: "شغلي", about: "مين أنا", now: "دلوقتي", contact: "كلّمني" },
    preview: {
      work: "مشروع اشتغلت عليه",
      workCta: "شوف الشغل",
      about: "من تجارة طنطا لحد النهارده",
      now: "اللي بشتغل بيه كل يوم",
      contactTitle: "مصطفى حمدي",
      contactSub: "القاهرة، مصر",
      contactMsg: "أهلًا! إيه الأخبار؟ 👋",
      contactCta: "كلّمني على واتساب",
    },
  },
  hero: {
    im: "أنا",
    name: "مصطفى حمدي",
    role: "ببني مواقع ومتاجر وأنظمة، وبوصّلها للناس",
    follow: "تابعني",
    does: [
      { t: "سوفت وير", d: "ببني الموقع أو المتجر أو النظام" },
      { t: "سيو", d: "بخلّيه يظهر في جوجل" },
      { t: "ماركتنج", d: "وبجيب له الناس بالإعلانات" },
    ],
    work: "شوف شغلي",
    talk: "كلّمني",
    badge: "كلّمني ✦ قولّي أهلًا ✦ ",
    skillsT: "دوس على أي واحدة وبص على الشاشة",
    skills: [
      { n: "Next.js", p: "repin" },
      { n: "Shopify", p: "gbw" },
      { n: "سلة", p: "cottonil" },
      { n: "أنظمة", p: "rewaq" },
      { n: "WordPress", p: "sharkup" },
      { n: "متاجر", p: "asia" },
    ],
  },
  strip: "ناس اشتغلت معاهم",
  marquee: ["Next.js", "React", "WordPress", "Shopify", "سلة", "WooCommerce", "TypeScript", "GSAP", "Liquid", "Node.js", "Strapi", "n8n"],
  work: {
    title: "حاجات",
    accent: "بنيتها بإيدي",
    sub: "دول أقرب خمسة لقلبي.",
    all: "كل الشغل",
    filters: { all: "الكل", shopify: "Shopify", salla: "سلة", wordpress: "WordPress", custom: "Next.js" },
    visit: "افتح الموقع",
    private: "مش منشور",
    more: "وريني الباقي",
    less: "كفاية كده",
  },
  about: {
    title: "مين",
    accent: "مصطفى؟",
    text: "بشتغل في تلات حاجات بتكمّل بعض: سوفت وير، وسيو، وماركتنج. ببني الموقع أو المتجر أو النظام من أول سطر، وبظبطه عشان يظهر في جوجل، وبعرف أجيب له الناس بالإعلانات. وبتكلم بالعربي عن كل اللي اتعلمته.",
    cv: "نزّل الـ CV",
    drag: "امسك أي واحدة وارميها",
    stickers: ["React", "Next.js", "TypeScript", "WordPress", "Shopify", "سلة", "GSAP", "Node.js", "Strapi", "n8n", "Claude Code", "MySQL", "NestJS", "SEO"],
    steps: [
      { y: "2021", t: "اتخرجت من تجارة، محاسبة", at: "جامعة طنطا" },
      { y: "2024", t: "مطوّر React ومتخصص WordPress", at: "ABG" },
      { y: "2025", t: "بدأت شغل حر", at: "مصر والسعودية" },
      { y: "2026", t: "مطوّر ويب", at: "Fast Tracks" },
    ],
  },
  now: {
    title: "دلوقتي",
    cairo: "الساعة عندي في القاهرة",
    day: "صاحي وبشتغل",
    night: "غالبًا نايم",
    learnT: "اتعلمت مؤخرًا",
    learn: ["NestJS", "SEO", "Media Buying"],
    teachT: "بشرح بالعربي",
    teach: "بتكلم عن كل اللي اتعلمته، خطوة بخطوة",
  },
  talk: {
    title: "يلا نتكلم.",
    sub: "شغل، فكرة، أو سؤال في الكود. بقرا كل رسالة بنفسي.",
    name: "اسمك",
    namePh: "مثلًا: أحمد علي",
    phone: "موبايلك",
    phonePh: "مثلًا: 01012345678",
    email: "إيميلك",
    emailPh: "name@example.com",
    msg: "عايز تقول إيه؟",
    msgPh: "اكتب براحتك…",
    send: "ابعت",
    sending: "بيتبعت…",
    sentT: "وصلت!",
    sentS: "شكرًا ليك، هرد عليك في أقرب وقت.",
    again: "ابعت رسالة تانية",
    error: "الرسالة ماتبعتتش. جرّب تاني، أو كلّمني على واتساب.",
    errs: { name: "اكتب اسمك", phone: "اكتب رقم صحيح", email: "اكتب إيميل صحيح" },
  },
  footer: {
    big: "نوّرت.",
    lead: "وصلت لآخر الصفحة، بس مش لآخر الكلام.",
    shut: "اقفل اللابتوب وارجع للأول",
    nav: "الصفحة",
    made: "متصمم ومكتوب بالإيد في القاهرة",
    lift: "لفوق",
    floor: "الدور",
    ground: "الأرضي",
    going: "طالع…",
    chat: "كلّمني",
    cv: "نزّل الـ CV",
    whatsapp: "واتساب",
    rights: "كل الحقوق محفوظة",
  },
};

const en: Copy = {
  meta: {
    title: "Mostafa Hamdi | Software, SEO & Marketing",
    description: "I'm Mostafa Hamdi. I build websites, stores and systems with Next.js, WordPress and Shopify, and work on SEO and marketing. My work, my story and how to reach me.",
  },
  wa: "Hi Mostafa, I just saw your portfolio and wanted to say hello.",
  nav: {
    work: "Work",
    about: "About",
    now: "Now",
    contact: "Contact",
    cta: "Say hello",
    lang: "عربي",
    langHref: "/",
    menu: "Menu",
    close: "Close",
    sections: { top: "Home", work: "Work", about: "About", now: "Now", contact: "Contact" },
    preview: {
      work: "projects I worked on",
      workCta: "See the work",
      about: "From Tanta University to today",
      now: "What I work with every day",
      contactTitle: "Mostafa Hamdi",
      contactSub: "Cairo, Egypt",
      contactMsg: "Hey! What's up? 👋",
      contactCta: "Message me on WhatsApp",
    },
  },
  hero: {
    im: "I'm",
    name: "Mostafa Hamdi",
    role: "I build websites, stores and systems, and help people find them",
    follow: "Follow me",
    does: [
      { t: "Software", d: "I build the site, store or system" },
      { t: "SEO", d: "I help it show up on Google" },
      { t: "Marketing", d: "I bring people to it with ads" },
    ],
    work: "See my work",
    talk: "Let's talk",
    badge: "LET'S TALK ✦ SAY HELLO ✦ ",
    skillsT: "Press one and watch the screen",
    skills: [
      { n: "Next.js", p: "repin" },
      { n: "Shopify", p: "gbw" },
      { n: "Salla", p: "cottonil" },
      { n: "Systems", p: "rewaq" },
      { n: "WordPress", p: "sharkup" },
      { n: "Stores", p: "asia" },
    ],
  },
  strip: "People I've worked with",
  marquee: ["Next.js", "React", "WordPress", "Shopify", "Salla", "WooCommerce", "TypeScript", "GSAP", "Liquid", "Node.js", "Strapi", "n8n"],
  work: {
    title: "Things I",
    accent: "built by hand",
    sub: "These five are my favourites.",
    all: "All my work",
    filters: { all: "All", shopify: "Shopify", salla: "Salla", wordpress: "WordPress", custom: "Next.js" },
    visit: "Open the site",
    private: "Not public",
    more: "Show me the rest",
    less: "That's enough",
  },
  about: {
    title: "Who is",
    accent: "Mostafa?",
    text: "I work on three things that complete each other: software, SEO and marketing. I build the website, store or system from the first line, set it up to show on Google, and know how to bring people to it with ads. And I talk in Arabic about everything I've learned.",
    cv: "Download my CV",
    drag: "Grab one and throw it",
    stickers: ["React", "Next.js", "TypeScript", "WordPress", "Shopify", "Salla", "GSAP", "Node.js", "Strapi", "n8n", "Claude Code", "MySQL", "NestJS", "SEO"],
    steps: [
      { y: "2021", t: "Graduated in accounting", at: "Tanta University" },
      { y: "2024", t: "React developer & WordPress specialist", at: "ABG" },
      { y: "2025", t: "Went freelance", at: "Egypt & Saudi Arabia" },
      { y: "2026", t: "Web developer", at: "Fast Tracks" },
    ],
  },
  now: {
    title: "Right now",
    cairo: "My time in Cairo",
    day: "Awake and working",
    night: "Probably asleep",
    learnT: "Recently learned",
    learn: ["NestJS", "SEO", "Media Buying"],
    teachT: "Teaching in Arabic",
    teach: "I talk about everything I've learned, step by step",
  },
  talk: {
    title: "Let's talk.",
    sub: "Work, an idea or a code question. I read every message myself.",
    name: "Your name",
    namePh: "e.g. Sara Ahmed",
    phone: "Your phone",
    phonePh: "e.g. +20 101 234 5678",
    email: "Your email",
    emailPh: "name@example.com",
    msg: "What's on your mind?",
    msgPh: "Take your time…",
    send: "Send",
    sending: "Sending…",
    sentT: "Got it!",
    sentS: "Thank you. I'll reply as soon as I can.",
    again: "Send another",
    error: "The message didn't send. Try again, or message me on WhatsApp.",
    errs: { name: "Add your name", phone: "Add a valid phone", email: "Add a valid email" },
  },
  footer: {
    big: "Thanks for coming.",
    lead: "This is the end of the page, not the end of the conversation.",
    shut: "Close the laptop, back to the start",
    nav: "Page",
    made: "Designed and hand-coded in Cairo",
    lift: "Back to top",
    floor: "Floor",
    ground: "Ground",
    going: "Going up…",
    chat: "Message me",
    cv: "Download my CV",
    whatsapp: "WhatsApp",
    rights: "All rights reserved",
  },
};

export const copy: Record<Lang, Copy> = { ar, en };
