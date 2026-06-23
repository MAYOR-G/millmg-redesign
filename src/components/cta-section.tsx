import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { company } from "@/data/company";

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-mmg-red py-24 text-center text-white lg:py-32">
      <div className="technical-grid absolute inset-0 opacity-15" />
      <div className="absolute inset-0 flex items-center justify-center font-display text-[14vw] font-semibold uppercase leading-none text-white/[.035]">MMG</div>
      <div className="site-container relative z-10">
        <span className="text-xs font-extrabold uppercase tracking-[.18em] text-white/70">Start a conversation</span>
        <h2 className="section-title mx-auto mt-6 max-w-5xl">Discuss your next manufacturing requirement</h2>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 text-base font-semibold sm:flex-row sm:gap-8">
          <a href={company.phoneHref} className="hover:-translate-y-0.5">{company.phone}</a>
          <span className="hidden text-white/35 sm:block">/</span>
          <a href={company.emailHref} className="hover:-translate-y-0.5">{company.email}</a>
        </div>
        <Link href="/contact" className="button-secondary group mt-10 bg-[var(--paper)] text-mmg-charcoal hover:bg-mmg-charcoal hover:text-white">Make an enquiry <ArrowRight size={17} className="transition-transform duration-[350ms] group-hover:translate-x-1" /></Link>
      </div>
    </section>
  );
}
