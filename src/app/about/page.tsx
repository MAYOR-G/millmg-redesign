import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { CTASection } from "@/components/cta-section";
import { MotionReveal } from "@/components/motion-reveal";
import { PageHero } from "@/components/page-hero";
import { company, sourceImages } from "@/data/company";

export const metadata: Metadata = {
  title: "About MMG",
  description: "Learn about Millennium Manufacturing Group, its two West Midlands facilities, skilled workforce and single-source manufacturing model.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About the group" title="The stamp of serious manufacturing" intro="One of the UK’s largest independent metal presswork specialists, bringing together Millennium Pressed Metal and Millennium Assemblies." image={sourceImages.about} breadcrumbs={[{ label: "About" }]} />
      <section className="section-pad bg-white">
        <div className="site-container grid items-start gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <MotionReveal><span className="eyebrow">Introducing MMG</span><h2 className="section-title mt-5">Two businesses. One production offer.</h2></MotionReveal>
          <MotionReveal delay={.08}>
            <div className="space-y-5 text-lg leading-8 text-mmg-muted">
              <p>Millennium Manufacturing Group is one of the UK’s largest independent metal presswork specialists. It brings together Millennium Pressed Metal and Millennium Assemblies.</p>
              <p>The group produces more than 20 million parts every year for customers across automotive, construction, domestic goods, electronics, rail and security.</p>
              <p>An 80-strong skilled workforce operates from two West Midlands facilities, supporting low and high-volume production and fast response to changing requirements.</p>
            </div>
            <div className="mt-9 grid gap-px bg-mmg-steel sm:grid-cols-2">
              {company.companies.map((name) => <div key={name} className="bg-mmg-offwhite p-6"><span className="text-xs font-extrabold uppercase tracking-widest text-mmg-red">Group company</span><h3 className="mt-3 font-heading text-3xl font-bold uppercase">{name}</h3></div>)}
            </div>
          </MotionReveal>
        </div>
      </section>
      <section id="product-development" className="scroll-mt-32 bg-mmg-offwhite section-pad">
        <div className="site-container grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden angled"><Image src={sourceImages.productDevelopment.src} alt={sourceImages.productDevelopment.alt} fill sizes="50vw" className="object-cover" /></div>
          <div>
            <span className="eyebrow">Product development</span>
            <h2 className="section-title mt-5">Engineering out cost before full production</h2>
            <p className="mt-7 text-lg leading-8 text-mmg-muted">MMG has a track record in prototype and development projects, helping identify defects or design issues before full production begins.</p>
            <ul className="mt-7 space-y-3">{["Early-stage manufacturing input", "Prototype production", "Complex product problem solving", "Design issue identification", "Production introduction support"].map((item) => <li key={item} className="flex gap-3"><Check size={18} className="mt-1 text-mmg-red" />{item}</li>)}</ul>
            <Link href="/contact" className="button-dark mt-8">Discuss a development project <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
