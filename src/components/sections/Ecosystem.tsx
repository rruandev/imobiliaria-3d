"use client";

import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { useRef } from "react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

const CONNECTIONS = ["Parque", "Shopping", "Metrô", "Escola"];

export default function Ecosystem() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <section
      ref={ref}
      className="relative z-10 flex h-[100vh] w-full flex-col items-center justify-center px-6 text-center"
    >
      <motion.span
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        variants={fadeUp}
        className="mb-4 font-mono text-xs uppercase tracking-[0.4em] text-cyan-200/70"
      >
        02 — Ecossistema
      </motion.span>
      <motion.h2
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        variants={fadeUp}
        className="max-w-4xl text-[8vw] font-semibold leading-[0.95] tracking-tight text-white sm:text-[5.5vw]"
      >
        Você não está
        <br />
        comprando um apartamento.
      </motion.h2>
      <motion.p
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        variants={fadeUp}
        className="mt-6 max-w-md text-sm font-light text-white/50 sm:text-base"
      >
        Está comprando um estilo de vida. Uma rede de luz parte da varanda e
        conecta o seu novo endereço a tudo que importa.
      </motion.p>

      <div className="mt-12 flex flex-wrap items-center justify-center gap-x-3 gap-y-3">
        {CONNECTIONS.map((label, i) => (
          <ConnectionNode
            key={label}
            label={label}
            index={i}
            total={CONNECTIONS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}

function ConnectionNode({
  label,
  index,
  total,
  progress,
}: {
  label: string;
  index: number;
  total: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const start = 0.35 + (index / total) * 0.45;
  const end = start + 0.12;
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const x = useTransform(progress, [start, end], [-16, 0]);

  return (
    <motion.div style={{ opacity, x }} className="flex items-center gap-2">
      {index > 0 && <span className="h-px w-6 bg-gradient-to-r from-cyan-200/0 via-cyan-200/60 to-cyan-200/60" />}
      <span className="rounded-full border border-cyan-200/30 bg-cyan-200/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-cyan-100/80">
        {label}
      </span>
    </motion.div>
  );
}
