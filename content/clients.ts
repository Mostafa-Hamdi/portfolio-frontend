/**
 * Client logos shown in the marquee under the hero.
 * Files live in /public/clients (trimmed, transparent webp). To add one:
 * drop the file there and add a line here.
 */
export interface Client {
  id: string;
  name: string;
  logo: string;
  url?: string;
  /** width / height of the trimmed logo — used to give every logo the same visual weight */
  ratio: number;
}

export const clients: Client[] = [
  { id: "repin", name: "Rep iN", logo: "/clients/repin.webp", ratio: 3.32 },
  { id: "ggs", name: "Golden Gates Solutions", logo: "/clients/ggs.webp", ratio: 1.63 },
  { id: "kion", name: "KION Electric", logo: "/clients/kion.webp", ratio: 3.85 },
  { id: "tarik", name: "Tarik Alamal Alalamia", logo: "/clients/tarik.webp", ratio: 1.62 },
  { id: "fasttracks", name: "Fasttracks", logo: "/clients/fasttracks.webp", ratio: 3.39 },
  { id: "aura", name: "Aura CRM", logo: "/clients/aura.webp", ratio: 2.65 },
  { id: "babel", name: "Babel Marketing Agency", logo: "/clients/babel.webp", ratio: 2.84 },
  { id: "asia", name: "Asia Abo Hamar", logo: "/clients/asia.webp", ratio: 2.25 },
  { id: "almatbakh", name: "Almatbakh", logo: "/clients/almatbakh.webp", ratio: 1.06 },
  { id: "ruqyah", name: "Al-Ruqyah", logo: "/clients/ruqyah.webp", ratio: 1.62 },
  { id: "info", name: "Info Magazine", logo: "/clients/info.webp", ratio: 2.51 },
  { id: "saqr", name: "Saqr Al-Sahraa Medical", logo: "/clients/saqr.webp", ratio: 1.38 },
  { id: "tavan", name: "Tavan", logo: "/clients/tavan.webp", ratio: 1.03 },
  { id: "newtoptrade", name: "New Top Trade", logo: "/clients/newtoptrade.webp", ratio: 1.53 },
  { id: "kreaz", name: "Kreaz Dessert", logo: "/clients/kreaz.webp", ratio: 1.00 },
  { id: "zeiia", name: "Zeiia", logo: "/clients/zeiia.webp", ratio: 1.18 },
];
