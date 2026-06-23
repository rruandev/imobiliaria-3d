"use client";

import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

export const scrollState = {
  progress: 0,
  velocity: 0,
};

let initialized = false;

export function initScrollProgress() {
  if (initialized) return;
  initialized = true;

  gsap.registerPlugin(ScrollTrigger);

  ScrollTrigger.create({
    trigger: "#site-root",
    start: "top top",
    end: "bottom bottom",
    onUpdate: (self) => {
      scrollState.velocity = self.getVelocity() / 1000;
      scrollState.progress = self.progress;
    },
  });
}
