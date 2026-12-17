"use client";

import { useEffect, useState } from "react";
import { copy, type Lang } from "@/content/copy";
import type { SegmentId } from "@/content/projects";
import { SiteContext, observeReveals } from "./site-context";
import SmoothScroll from "./SmoothScroll";
import Nav from "./Nav";
import Hero from "./Hero";
import Strip from "./Strip";
import Leak from "./Leak";
import Work from "./Work";
import Services from "./Services";
import Process from "./Process";
import Faq from "./Faq";
import Builder from "./Builder";
import Footer from "./Footer";
import MobileBar from "./MobileBar";
import Floaters from "./Floaters";

export default function Site({ lang }: { lang: Lang }) {
  const [segment, setSegment] = useState<SegmentId>("ecommerce");
  const t = copy[lang];

  useEffect(() => observeReveals(), []);

  return (
    <SiteContext.Provider value={{ lang, t, segment, setSegment }}>
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <Strip />
        <Leak />
        <Work />
        <Services />
        <Process />
        <Faq />
        <Builder />
      </main>
      <Footer />
      <MobileBar />
      <Floaters />
    </SiteContext.Provider>
  );
}
