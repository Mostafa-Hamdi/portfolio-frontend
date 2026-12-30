import type { Lang } from "./copy";

export type Platform = "shopify" | "salla" | "wordpress" | "custom";

type L = Record<Lang, string>;

export interface Project {
  id: string;
  name: L;
  sector: L;
  summary: L;
  platform: Platform;
  image: string;
  url?: string;
  /** What it is really built with (checked on the live site / repo). */
  tech?: string[];
}

/** Order here = order on the site. */
export const projects: Project[] = [
  {
    id: "repin",
    name: { ar: "RepiN — نظام المبيعات الميدانية", en: "RepiN — Field Sales Platform" },
    sector: { ar: "SaaS · مصر والسعودية", en: "SaaS · Egypt & KSA" },
    summary: {
      ar: "موقع نظام متابعة المناديب والمبيعات الميدانية: عربي وإنجليزي، صفحة لكل جزء في المنتج ولكل قطاع، ومشاهد متحركة تشرح يوم المندوب من المخزن للتحصيل.",
      en: "Site for a field-sales platform: Arabic and English, a page for every product part and sector, and animated scenes that follow a rep's day from stock to collection.",
    },
    platform: "custom",
    image: "/work/repin.webp",
    url: "https://repin-beryl.vercel.app/",
    tech: ["Next.js", "TypeScript", "Tailwind", "Redux Toolkit", "Zod"],
  },
  {
    id: "rewaq",
    name: { ar: "رواق — نظام إدارة السناتر", en: "Rewaq — Center Management System" },
    sector: { ar: "تعليم · SaaS", en: "Education · SaaS" },
    summary: {
      ar: "نظام لإدارة أكثر من سنتر: حضور بالـ QR في ثوانٍ، مدفوعات وإيصالات، ودخول منفصل للموظفين والطلاب وأولياء الأمور.",
      en: "Multi-center management for tutoring centers: QR attendance in seconds, payments and receipts, and separate logins for staff, students and parents.",
    },
    platform: "custom",
    image: "/work/rewaq-home.webp",
    url: "https://newcenterk.vercel.app/",
    tech: ["Next.js", "React", "Tailwind", "GSAP", "Zod"],
  },
  {
    id: "gbw",
    name: { ar: "GBW Store", en: "GBW Store" },
    sector: { ar: "تجارة إلكترونية · تقنية وأمن", en: "E-commerce · Security tech" },
    summary: {
      ar: "متجر Shopify بمميزات مخصصة: تتبع الطلب، إرفاق صورة واختيار موعد التوصيل، زر شراء ثابت، عدد المشاهدين الآن، وعروض «يُشترى معه» والباقات.",
      en: "Shopify store with custom features: order tracking, image attachment and delivery-time selection, sticky add to cart, live viewer counts, pair-with and bundle offers.",
    },
    platform: "shopify",
    image: "/work/gbw.webp",
    url: "https://gbwstore.com/",
    tech: ["Shopify", "Liquid", "JavaScript", "GSAP"],
  },
  {
    id: "cottonil",
    name: { ar: "Cottonil KSA", en: "Cottonil KSA" },
    sector: { ar: "أزياء · السعودية", en: "Apparel · Saudi Arabia" },
    summary: {
      ar: "متجر سلة لملابس القطن المصري في السعودية، بثيم مخصص ومزايا خاصة مثل زر الإضافة الثابت وزر «اشترِ الآن».",
      en: "Salla store for Egyptian-cotton apparel in Saudi Arabia, on a custom theme with sticky add to cart and a buy-now button.",
    },
    platform: "salla",
    image: "/work/cottonil.webp",
    url: "https://cottonnilksa.com/",
  },
  {
    id: "sharkup",
    name: { ar: "SharkUp", en: "SharkUp" },
    sector: { ar: "وكالة تسويق · السعودية", en: "Marketing agency · KSA" },
    summary: {
      ar: "موقع عربي لوكالة تسويق رقمي سعودية: سيو، إدارة حملات، سوشيال ميديا، وتطوير متاجر.",
      en: "Arabic site for a Saudi digital-marketing agency: SEO, ad campaigns, social media and e-commerce builds.",
    },
    platform: "wordpress",
    image: "/work/sharkup.webp",
    url: "https://sharkup.net/",
    tech: ["WordPress", "Elementor", "PHP", "GSAP"],
  },
  {
    id: "fasttracks",
    name: { ar: "Fasttracks", en: "Fasttracks" },
    sector: { ar: "سفر وخدمات أعمال · السعودية", en: "Travel & business services · KSA" },
    summary: {
      ar: "شركة سعودية للسفر والسياحة وخدمات الأعمال، بموقع يعرض الخدمات بوضوح ويقود للتواصل.",
      en: "Saudi travel, tourism and business-services company, with a site that makes every service clear and leads to contact.",
    },
    platform: "wordpress",
    image: "/work/fasttracks.webp",
    url: "https://last.fasttracks.online/",
    tech: ["WordPress", "Elementor", "PHP", "JavaScript"],
  },
  {
    id: "tarik",
    name: { ar: "طريق الأمل العالمية", en: "Tarik Alamal Alalamia" },
    sector: { ar: "استشارات وتأسيس شركات · السعودية", en: "Business setup · KSA" },
    summary: {
      ar: "استشارات تأسيس الشركات والاستثمار في السعودية، على ثيم ووردبريس مبرمج خصيصًا بالعربي والإنجليزي.",
      en: "Business-setup and investment consultancy in Saudi Arabia, on a custom-coded bilingual WordPress theme.",
    },
    platform: "wordpress",
    image: "/work/tarik.webp",
    url: "https://tarikalamalalalmia.com/",
  },
  {
    id: "ggs",
    name: { ar: "Golden Gates Solutions", en: "Golden Gates Solutions" },
    sector: { ar: "أبواب وبوابات أوتوماتيك · السعودية", en: "Automatic doors · KSA" },
    summary: {
      ar: "شركة أبواب وبوابات أوتوماتيك في السعودية، بثيم مخصص يعرض المنتجات والخدمات والمشاريع.",
      en: "Automatic doors and gates company in Saudi Arabia, on a custom theme for products, services and projects.",
    },
    platform: "wordpress",
    image: "/work/ggs.webp",
  },
  {
    id: "aura",
    name: { ar: "Aura CRM", en: "Aura CRM" },
    sector: { ar: "نظام CRM", en: "CRM system" },
    summary: {
      ar: "نظام CRM مخصص لإدارة العملاء ومراحل البيع ونمو الأعمال.",
      en: "Custom CRM for managing customers, pipelines and growth.",
    },
    platform: "custom",
    image: "/work/aura.png",
    url: "https://auracrm-pi.vercel.app",
  },
  {
    id: "metaspace",
    name: { ar: "Meta Space", en: "Meta Space" },
    sector: { ar: "منصة تسويق بالعمولة", en: "Affiliate commerce platform" },
    summary: {
      ar: "منصة عربية للتسويق بالعمولة: المسوّق يبيع منتجات جاهزة ويتابع الطلبات والعمولات بدون مخزون.",
      en: "Arabic affiliate platform where marketers sell ready products and track orders and commissions — no inventory.",
    },
    platform: "custom",
    image: "/work/metaspace.webp",
    url: "https://4metaspace.com/",
  },
  {
    id: "asia",
    name: { ar: "آسيا أبو حمر", en: "Asia Abou Hamar" },
    sector: { ar: "متجر تجميل · مصر", en: "Beauty store · Egypt" },
    summary: {
      ar: "متجر تجميل ثنائي اللغة في مصر للمكياج والعطور ومستحضرات التجميل وعروض الباقات.",
      en: "Bilingual beauty store in Egypt for makeup, perfume, cosmetics and bundle offers.",
    },
    platform: "wordpress",
    image: "/work/asia.webp",
    url: "https://asiaegy.com/",
  },
  {
    id: "chemistry",
    name: { ar: "د. ليلى منصور — كيمياء", en: "Dr. Laila Mansour — Chemistry" },
    sector: { ar: "موقع مدرّس", en: "Teacher website" },
    summary: {
      ar: "موقع لمدرّسة كيمياء: المجموعات المتاحة، تجارب وكورسات مسجلة، حجز مقعد في المعمل، ودخول للطالب.",
      en: "Chemistry teacher site: open groups, recorded experiments and courses, lab-seat booking and a student login.",
    },
    platform: "custom",
    image: "/work/chemistry.webp",
    url: "https://teacher2-eight.vercel.app/",
  },
  {
    id: "math",
    name: { ar: "مصطفى حمدي — رياضيات", en: "Mostafa Hamdy — Math" },
    sector: { ar: "موقع مدرّس", en: "Teacher website" },
    summary: {
      ar: "موقع لمدرّس رياضيات: حجز المجموعات، كورسات أونلاين، دخول للطالب، وتواصل مباشر على واتساب.",
      en: "Math teacher site: group booking, online courses, student login and direct WhatsApp contact.",
    },
    platform: "custom",
    image: "/work/math.webp",
    url: "https://teacher-eight-dun.vercel.app/",
  },
  {
    id: "lenix",
    name: { ar: "Lenixmedia", en: "Lenixmedia" },
    sector: { ar: "وكالة رقمية · بريطانيا", en: "Digital agency · UK" },
    summary: {
      ar: "موقع وكالة رقمية في بريطانيا بإعداد ووردبريس نظيف وحديث.",
      en: "UK digital-agency website on a clean, modern WordPress build.",
    },
    platform: "wordpress",
    image: "/work/lenix.png",
    url: "https://lenixmedia.co.uk/",
  },
  {
    id: "kion",
    name: { ar: "Kion Electric", en: "Kion Electric" },
    sector: { ar: "متجر أدوات كهربائية", en: "Electrical store" },
    summary: {
      ar: "متجر WooCommerce لمنتجات الكهرباء، مبني لتصفح سلس ودفع آمن.",
      en: "WooCommerce store for electrical products, built for smooth browsing and secure checkout.",
    },
    platform: "wordpress",
    image: "/work/kion.png",
    url: "https://kionelectric.com",
  },
  {
    id: "babel",
    name: { ar: "Babel", en: "Babel" },
    sector: { ar: "وكالة إبداعية", en: "Creative agency" },
    summary: {
      ar: "موقع ووردبريس حديث يركّز على التصميم النظيف والأداء السريع.",
      en: "Modern WordPress site focused on clean design and fast performance.",
    },
    platform: "wordpress",
    image: "/work/babel.png",
    url: "https://babel-agency.com",
  },
  {
    id: "almatbakh",
    name: { ar: "المطبخ", en: "Al-Matbakh" },
    sector: { ar: "منصة محتوى", en: "Content platform" },
    summary: {
      ar: "منصة وصفات ومحتوى طبخ على ووردبريس.",
      en: "Recipe and cooking-content platform on WordPress.",
    },
    platform: "wordpress",
    image: "/work/almatbakh.png",
    url: "https://al-matbakh.com/",
  },
  {
    id: "info",
    name: { ar: "Info Magazine", en: "Info Magazine" },
    sector: { ar: "مجلة إلكترونية", en: "Online magazine" },
    summary: {
      ar: "مجلة إلكترونية على ووردبريس للأخبار والمقالات.",
      en: "WordPress-powered online magazine for news and articles.",
    },
    platform: "wordpress",
    image: "/work/info.png",
    url: "https://info-magazine.com/",
  },
  {
    id: "ruqyah",
    name: { ar: "الرقية", en: "Al-Ruqyah" },
    sector: { ar: "محتوى تعليمي", en: "Educational content" },
    summary: {
      ar: "مدونة ووردبريس لمحتوى ديني وتعليمي.",
      en: "WordPress blog for religious and educational content.",
    },
    platform: "wordpress",
    image: "/work/ruqyah.png",
    url: "https://al-ruqyah.com/",
  },
];

export const projectById = (id: string) => projects.find((p) => p.id === id);
