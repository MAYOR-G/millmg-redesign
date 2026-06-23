import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { CTASection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { sectors, sectorsHero } from "@/data/sectors";

export const metadata: Metadata = {
  title: "Manufacturing Sectors",
  description: "Metal manufacturing capabilities for automotive, construction, domestic goods, electronics, rail and security sectors.",
  alternates: { canonical: "/sectors" },
};

export default function SectorsPage() {
  return (
    <>
      <PageHero eyebrow="Markets served" title="A critical supplier across industry" intro="Pressed, machined, formed, welded and assembled components for demanding production environments." image={sectorsHero} breadcrumbs={[{ label: "Sectors" }]} />
      <section className="section-pad bg-mmg-offwhite">
        <div className="site-container space-y-8">
          {sectors.map((sector, index) => (
            <article key={sector.name} className="grid overflow-hidden bg-white shadow-industrial lg:grid-cols-2">
              <div className={`relative min-h-[360px] ${index % 2 ? "lg:order-2" : ""}`}>
                <Image src={sector.image.src} alt={sector.image.alt} fill sizes="50vw" className="object-cover" />
                <span className="absolute left-5 top-5 bg-mmg-red px-3 py-2 text-xs font-extrabold text-white">0{index + 1}</span>
              </div>
              <div className="flex items-center p-8 lg:p-14">
                <div>
                  <h2 className="section-title">{sector.name}</h2>
                  <p className="mt-6 text-lg leading-8 text-mmg-muted">{sector.description}</p>
                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">{sector.capabilities.map((item) => <li key={item} className="flex gap-2 text-sm font-semibold"><Check size={16} className="mt-0.5 text-mmg-red" />{item}</li>)}</ul>
                  <Link href="/contact" className="button-dark mt-8">Discuss requirements <ArrowRight size={17} /></Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}
