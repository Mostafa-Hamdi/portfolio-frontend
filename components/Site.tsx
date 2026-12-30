"use client";

import { copy, type Lang } from "@/content/copy";
import { SiteContext } from "./site-context";
import SmoothScroll from "./SmoothScroll";
import Nav from "./Nav";
import Hero from "./Hero";
import Strip from "./Strip";
import Work from "./Work";
import About from "./About";
import Now from "./Now";
import Talk from "./Talk";
import Footer from "./Footer";
import MobileBar from "./MobileBar";
import Floaters from "./Floaters";

export default function Site({ lang }: { lang: Lang }) {
  return (
    <SiteContext.Provider value={{ lang, t: copy[lang] }}>
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <Strip />
        <Work />
        <About />
        <Now />
        <Talk />
      </main>
      <Footer />
      <MobileBar />
      <Floaters />
    </SiteContext.Provider>
  );
}
