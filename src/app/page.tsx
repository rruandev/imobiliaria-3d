"use client";

import dynamic from "next/dynamic";
import SmoothScroll from "@/components/SmoothScroll";
import Hero from "@/components/sections/Hero";
import Fragment from "@/components/sections/Fragment";
import Ecosystem from "@/components/sections/Ecosystem";
import Showcase from "@/components/sections/Showcase";
import Finale from "@/components/sections/Finale";

const Experience = dynamic(() => import("@/components/canvas/Experience"), {
  ssr: false,
});

export default function Home() {
  return (
    <SmoothScroll>
      <main id="site-root" className="relative">
        <Experience />
        <div className="relative">
          <Hero />
          <Fragment />
          <Ecosystem />
          <Showcase />
          <Finale />
        </div>
      </main>
    </SmoothScroll>
  );
}
