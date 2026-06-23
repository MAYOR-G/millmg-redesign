"use client";

import { motion, useReducedMotion } from "framer-motion";
import { productionJourney } from "@/data/company";

export function ProcessJourney() {
  const reduce = useReducedMotion();
  return (
    <div className="relative mt-16">
      <motion.div
        className="absolute left-6 top-0 hidden h-px bg-mmg-red lg:left-[8.33%] lg:right-[8.33%] lg:top-8 lg:block"
        initial={reduce ? false : { transform: "scaleX(0)", transformOrigin: "left" }}
        whileInView={reduce ? undefined : { transform: "scaleX(1)", transformOrigin: "left" }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 1.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      />
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-6">
        {productionJourney.map((item, index) => (
          <motion.article
            key={item.step}
            initial={reduce ? false : { opacity: 0, transform: "translate3d(0, 30px, 0)" }}
            whileInView={reduce ? undefined : { opacity: 1, transform: "translate3d(0, 0, 0)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: .7, delay: index * .1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            <div className="grid size-16 place-items-center rounded-full border border-mmg-red bg-mmg-offwhite font-display text-2xl text-mmg-red">{item.step}</div>
            <h3 className="mt-6 font-heading text-2xl font-bold uppercase">{item.title}</h3>
            <p className="mt-3 text-sm leading-6 text-mmg-muted">{item.text}</p>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
