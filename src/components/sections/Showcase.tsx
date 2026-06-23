"use client";

import { motion, Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

export default function Showcase() {
  return (
    <section className="relative z-10 flex h-[100vh] w-full flex-col items-center justify-center px-6 text-center">
      <motion.span
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        variants={fadeUp}
        className="mb-4 font-mono text-xs uppercase tracking-[0.4em] text-amber-200/70"
      >
        03 — Empreendimentos
      </motion.span>
      <motion.h2
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        variants={fadeUp}
        className="max-w-4xl text-[8vw] font-semibold leading-[0.95] tracking-tight text-white sm:text-[5.5vw]"
      >
        Esculturas
        <br />
        arquitetônicas.
      </motion.h2>
      <motion.p
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        variants={fadeUp}
        className="mt-6 max-w-md text-sm font-light text-white/50 sm:text-base"
      >
        Os empreendimentos flutuam no espaço, girando lentamente sob luz
        reativa — cada ângulo revela um novo acabamento, uma nova vista.
      </motion.p>
    </section>
  );
}
