"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { company, sourceImages } from "@/data/company";

const words = "World-Class Metal Presswork, Machining and Assembly".split(" ");

export function CinematicHero() {
  const reduce = useReducedMotion();
  return (
    <section className="relative flex min-h-screen overflow-hidden bg-mmg-charcoal text-white">
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { transform: "scale(1.08)" }}
        animate={reduce ? undefined : { transform: "scale(1)" }}
        transition={{ duration: 2, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <Image src={sourceImages.hero.src} alt={sourceImages.hero.alt} fill priority sizes="100vw" className="object-cover object-center brightness-[.72] saturate-[.72] contrast-[1.08]" />
      </motion.div>
      <div className="image-scrim absolute inset-0" />
      <div className="technical-grid absolute inset-0 opacity-15" />
      <div className="site-container relative z-10 flex min-h-screen items-center pb-40 pt-32 lg:pt-40">
        <div className="max-w-[920px]">
          <motion.span initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .8 }} className="eyebrow text-white">
            West Midlands manufacturing
          </motion.span>
          <h1 className="display-title mt-8 max-w-[15ch]">
            {words.map((word, index) => (
              <motion.span
                key={`${word}-${index}`}
                className="mr-[.24em] inline-block"
                initial={reduce ? false : { opacity: 0, transform: "translate3d(0, 28px, 0)" }}
                animate={{ opacity: 1, transform: "translate3d(0, 0, 0)" }}
                transition={{ duration: 1, delay: .12 + index * .08, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                {word}
              </motion.span>
            ))}
          </h1>
          <motion.p
            initial={reduce ? false : { opacity: 0, transform: "translate3d(0, 24px, 0)" }}
            animate={{ opacity: 1, transform: "translate3d(0, 0, 0)" }}
            transition={{ duration: 1, delay: .8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="mt-8 max-w-[520px] text-lg leading-8 text-white/80"
          >
            {company.description}
          </motion.p>
          <motion.div
            initial={reduce ? false : { opacity: 0, transform: "translate3d(0, 24px, 0)" }}
            animate={{ opacity: 1, transform: "translate3d(0, 0, 0)" }}
            transition={{ duration: 1, delay: .95, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="mt-8 flex flex-col gap-4 sm:flex-row"
          >
            <Link href="/contact" className="button-primary group">Make an enquiry <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" /></Link>
            <Link href="/services" className="button-secondary group">Explore capabilities <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" /></Link>
          </motion.div>
        </div>
      </div>
      <div className="absolute inset-x-4 bottom-6 z-20 mx-auto max-w-site border border-white/15 bg-white/[.08] backdrop-blur-xl md:inset-x-8">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {company.stats.map((stat) => (
            <div key={stat.label} className="px-4 py-5 text-center even:border-l even:border-white/15 lg:border-l lg:first:border-l-0 lg:px-8">
              <strong className="font-display text-3xl font-semibold">{stat.value}{stat.suffix}</strong>
              <span className="mt-1 block text-[.68rem] font-bold uppercase tracking-[.12em] text-white/65">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
