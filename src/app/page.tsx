import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Factory, Layers3 } from "lucide-react";
import { CTASection } from "@/components/cta-section";
import { CinematicHero } from "@/components/cinematic-hero";
import { MobileEnquiry } from "@/components/mobile-enquiry";
import { MotionReveal } from "@/components/motion-reveal";
import { ParallaxImage } from "@/components/parallax-image";
import { ProcessJourney } from "@/components/process-journey";
import { ServiceCard } from "@/components/service-card";
import { StatNumber } from "@/components/stat-number";
import { company, sourceImages } from "@/data/company";
import { sectors } from "@/data/sectors";
import { services, supportingServices } from "@/data/services";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: "Millennium Manufacturing Group | Metal Presswork, Machining & Assembly UK",
  description: "Millennium Manufacturing Group provides pressed metal components, machined parts, tube and wire forms, welded assemblies, and single-source manufacturing solutions from the West Midlands.",
};

export default function HomePage() {
  return (
    <>
      <CinematicHero />

      <section className="section-pad bg-mmg-offwhite technical-grid-light">
        <div className="site-container">
          <div className="grid items-end gap-8 lg:grid-cols-[1.25fr_.55fr] lg:gap-16">
            <MotionReveal><span className="eyebrow">Core manufacturing services</span><h2 className="section-title mt-5">One supply route. Multiple processes.</h2></MotionReveal>
            <MotionReveal delay={0.08}><p className="max-w-xl text-lg leading-8 text-mmg-muted">MMG combines presswork, toolmaking, machining, forming, welding and assembly to reduce handoffs and simplify technically demanding supply requirements.</p></MotionReveal>
          </div>
          <div className="mt-16 grid gap-6 lg:grid-cols-12">
            {services.map((service, index) => (
              <MotionReveal key={service.slug} delay={(index % 2) * .08} className={index === 0 || index === 3 ? "lg:col-span-7" : "lg:col-span-5"}>
                <ServiceCard service={service} className={index === 0 || index === 3 ? "lg:min-h-[680px]" : "lg:min-h-[560px]"} />
              </MotionReveal>
            ))}
          </div>
          <div className="mt-16 grid border-y border-black/10 md:grid-cols-2 lg:grid-cols-4">
            {supportingServices.map((item) => (
              <Link key={item.title} href={item.href} className="group border-b border-black/10 py-8 md:px-6 lg:border-b-0 lg:border-r lg:last:border-r-0">
                <h3 className="font-heading text-2xl font-bold uppercase">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-mmg-muted">{item.text}</p>
                <span className="mt-5 inline-block text-xs font-bold uppercase tracking-widest text-mmg-red group-hover:translate-x-1">Explore →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="grid bg-[var(--paper)] lg:grid-cols-2">
        <ParallaxImage image={sourceImages.about} className="min-h-[560px] lg:min-h-[760px]" />
        <MotionReveal className="flex items-center px-6 py-24 md:px-12 lg:px-24 lg:py-32">
          <div>
            <span className="eyebrow">Millennium Manufacturing Group</span>
            <h2 className="section-title mt-5">Built around production reality</h2>
            <p className="mt-8 max-w-[62ch] text-lg leading-[1.7] text-[#555250]">Bringing together Millennium Pressed Metal and Millennium Assemblies, MMG is one of the UK’s largest independent metal presswork specialists.</p>
            <p className="mt-6 max-w-[62ch] leading-[1.7] text-[#555250]">Its two West Midlands facilities provide a practical single-source route from prototype and tooling through to presswork, machining, welding and complete assemblies.</p>
            <div className="mt-12 grid grid-cols-2 gap-8">
              <div className="border-t border-black/10 pt-6"><Factory className="text-mmg-red" /><strong className="mt-4 block font-heading text-2xl uppercase">Two facilities</strong></div>
              <div className="border-t border-black/10 pt-6"><Layers3 className="text-mmg-red" /><strong className="mt-4 block font-heading text-2xl uppercase">Single-source</strong></div>
            </div>
            <Link href="/about" className="group mt-12 inline-flex min-h-11 items-center gap-2 border-b border-mmg-red pb-1 text-sm font-bold uppercase tracking-wider">About MMG <ArrowRight size={17} className="transition-transform duration-[350ms] group-hover:translate-x-1" /></Link>
          </div>
        </MotionReveal>
      </section>

      <section className="relative overflow-hidden bg-mmg-charcoal py-24 text-white technical-grid">
        <div className="site-container grid sm:grid-cols-2 lg:grid-cols-4">
          {company.stats.map((stat) => (
            <div key={stat.label} className="border-b border-white/10 py-8 sm:border-r sm:px-8 lg:border-b-0 lg:px-12 lg:first:pl-0 lg:last:border-r-0">
              <div className="font-display text-[clamp(4rem,8vw,7rem)] leading-none text-white"><StatNumber value={stat.value} suffix={stat.suffix} /></div>
              <p className="mt-4 text-xs font-bold uppercase tracking-[.1em] text-[#99999F]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="site-container">
          <MotionReveal className="text-center"><span className="eyebrow">Industrial sectors</span><h2 className="section-title mx-auto mt-5 max-w-5xl">Made for <span className="relative inline-block after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:bg-mmg-red">demanding</span> supply chains</h2></MotionReveal>
          <div className="-mx-4 mt-16 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-3">
            {sectors.map((sector, index) => (
              <MotionReveal key={sector.name} delay={(index % 3) * .08} className="w-[82vw] shrink-0 snap-center md:w-auto">
                <Link href="/sectors" className="group image-zoom relative block aspect-[2/3] overflow-hidden bg-mmg-charcoal text-white">
                  <Image src={sector.image.src} alt={sector.image.alt} fill sizes="(max-width: 768px) 82vw, 33vw" className="object-cover opacity-75 saturate-[.72]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-mmg-charcoal via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-8 transition-transform duration-[350ms] group-hover:-translate-y-2">
                    <span className="text-xs font-bold text-white/60">0{index + 1}</span>
                    <h3 className="mt-2 font-display text-4xl font-semibold uppercase">{sector.name}</h3>
                    <p className="mt-3 translate-y-2 text-sm leading-6 text-white/70 opacity-0 transition-[opacity,transform] duration-[350ms] group-hover:translate-y-0 group-hover:opacity-100">{sector.description}</p>
                  </div>
                  <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-mmg-red transition-[width] duration-[350ms] group-hover:w-full" />
                </Link>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad overflow-hidden bg-mmg-offwhite">
        <div className="site-container">
          <MotionReveal><span className="eyebrow">Product development to production</span><h2 className="section-title mt-5 max-w-5xl">A joined-up manufacturing journey</h2></MotionReveal>
          <ProcessJourney />
        </div>
      </section>

      <section className="grid min-h-[720px] bg-mmg-charcoal text-white lg:grid-cols-2">
        <div className="relative flex items-center overflow-hidden px-6 py-24 md:px-12 lg:px-24">
          <div className="technical-grid absolute inset-0 opacity-40" />
          <MotionReveal className="relative z-10">
            <span className="eyebrow text-white">Quality-led manufacturing</span>
            <h2 className="section-title mt-5">Right first time is the standard</h2>
            <p className="mt-8 max-w-xl text-lg leading-[1.7] text-white/70">MMG states accreditation to ISO 9001:2015, supported by formal quality systems, co-ordinate measurement capability, a FARO measuring arm and PPAP documentation.</p>
            <div className="mt-10 inline-grid size-36 place-items-center rounded-full border border-white/25 text-center font-heading text-sm font-bold uppercase tracking-[.12em] text-white">ISO<br />9001:2015</div>
            <Link href="/quality" className="group ml-8 inline-flex min-h-11 items-center gap-2 border-b border-white/40 text-sm font-bold uppercase tracking-wider">Explore quality <ArrowRight size={17} className="transition-transform duration-[350ms] group-hover:translate-x-1" /></Link>
          </MotionReveal>
        </div>
        <ParallaxImage image={sourceImages.quality} className="min-h-[520px] lg:min-h-[720px]" />
      </section>
      <section className="grid min-h-[680px] bg-mmg-offwhite lg:grid-cols-2">
        <ParallaxImage image={sourceImages.factory} className="min-h-[480px] lg:min-h-[680px]" />
        <div className="flex items-center px-6 py-24 md:px-12 lg:px-24">
          <MotionReveal>
            <span className="eyebrow">Responsible operations</span>
            <h2 className="section-title mt-5">Control, review and continuous improvement</h2>
            <p className="mt-8 max-w-xl text-lg leading-[1.7] text-mmg-muted">MMG’s published environmental policy commits to legal and customer requirements, hazard and pollution control, communication and regular review. The source document dates from 2015 and is presented as historic policy evidence.</p>
            <Link href="/environmental-policy" className="group mt-10 inline-flex min-h-11 items-center gap-2 border-b border-mmg-red text-sm font-bold uppercase tracking-wider">Environmental policy <ArrowRight size={17} className="transition-transform duration-[350ms] group-hover:translate-x-1" /></Link>
          </MotionReveal>
        </div>
      </section>
      <CTASection />
      <MobileEnquiry />
    </>
  );
}
