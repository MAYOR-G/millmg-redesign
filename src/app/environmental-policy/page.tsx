import type { Metadata } from "next";
import Image from "next/image";
import { AlertCircle, Check } from "lucide-react";
import { CTASection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { sourceImages } from "@/data/company";

export const metadata: Metadata = {
  title: "Environmental Policy",
  description: "MMG’s published environmental commitments covering legal requirements, hazard control, pollution prevention, communication and review.",
  alternates: { canonical: "/environmental-policy" },
};

const commitments = ["Meet applicable legal and customer requirements", "Continually improve health, safety and environmental performance", "Identify principal health hazards and environmental impacts", "Control resource use, vehicle use, manual handling, waste and pollution risks", "Communicate policy to employees, contractors and interested parties", "Review the policy regularly"];

export default function EnvironmentalPage() {
  return (
    <>
      <PageHero eyebrow="Responsibility" title="Environmental policy and operational awareness" intro="A clear presentation of commitments recorded in MMG’s published health, safety and environmental policy." image={sourceImages.factory} breadcrumbs={[{ label: "Environmental policy" }]} />
      <section className="section-pad bg-white">
        <div className="site-container grid gap-12 lg:grid-cols-[1fr_.8fr]">
          <div>
            <span className="eyebrow">Published commitments</span>
            <h2 className="section-title mt-5">Control the impacts that manufacturing creates</h2>
            <p className="mt-7 text-lg leading-8 text-mmg-muted">The policy published by Millennium Assemblies describes a commitment to safe and healthy working conditions, legal and customer requirements, continual improvement, environmental performance and pollution prevention.</p>
            <ul className="mt-8 grid gap-4 md:grid-cols-2">{commitments.map((item) => <li key={item} className="flex gap-3 border border-mmg-steel bg-mmg-offwhite p-5"><Check size={18} className="mt-1 shrink-0 text-mmg-red" />{item}</li>)}</ul>
            <div className="mt-8 flex gap-3 border-l-4 border-amber-600 bg-amber-50 p-5 text-sm leading-6 text-amber-950"><AlertCircle className="mt-1 shrink-0" size={18} /><p>The source policy image is dated 1 June 2015. It is retained here as historic policy evidence and is not presented as proof that the standards named in that document remain current certifications.</p></div>
          </div>
          <div className="relative min-h-[680px] overflow-hidden border border-mmg-steel bg-mmg-offwhite shadow-industrial"><Image src="/images/source/environmental-policy.jpg" alt="MMG Health, Safety and Environmental Policy document dated 1 June 2015" fill sizes="40vw" className="object-contain p-4" /></div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
