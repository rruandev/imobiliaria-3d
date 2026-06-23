"use client";

import { motion, Variants } from "framer-motion";
import MagneticButton from "@/components/MagneticButton";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

export default function Finale() {
  return (
    <section className="relative z-10 flex h-[100vh] w-full flex-col items-center justify-center px-6 text-center">
      <motion.span
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        variants={fadeUp}
        className="mb-4 font-mono text-xs uppercase tracking-[0.4em] text-white/50"
      >
        04 — Convergência
      </motion.span>
      <motion.h2
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        variants={fadeUp}
        className="max-w-3xl text-[9vw] font-semibold leading-[0.95] tracking-tight text-white sm:text-[5.5vw]"
      >
        Alguns procuram imóveis.
        <br />
        Outros encontram o
        <br />
        lugar certo.
      </motion.h2>
      <motion.p
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        variants={fadeUp}
        className="mt-6 max-w-md text-sm font-light text-white/50 sm:text-base"
      >
        A cidade escurece. Milhares de luzes se acendem e convergem para um
        único ponto. O seu.
      </motion.p>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        variants={fadeUp}
        className="mt-12"
      >
        <MagneticButton>Agendar visita exclusiva</MagneticButton>
      </motion.div>

      <p className="absolute bottom-8 text-[10px] uppercase tracking-[0.3em] text-white/30">
        Atrium Residences © 2026 — Todos os direitos reservados
      </p>
    </section>
  );
}
