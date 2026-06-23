import type { Metadata } from "next";
import { Check } from "lucide-react";
import { CTASection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { company, sourceImages } from "@/data/company";
import { StatNumber } from "@/components/stat-number";

export const metadata: Metadata = {
  title: "Manufacturing Capacity",
  description: "Explore MMG’s two West Midlands facilities, 70+ presses, welding, CNC, wire forming and inspection capacity.",
  alternates: { canonical: "/capacity" },
};

const investments = ["2–6mm wire-forming capability", "Dedicated quality department with co-ordinate measurement and FARO equipment", "Design and prototype software capability", "Expanded MIG, TIG, arc, projection, stud and robotic welding", "CNC secondary machining"];

export default function CapacityPage() {
  return (
    <>
      <PageHero eyebrow="Capacity" title="Two world-class manufacturing facilities" intro="Production infrastructure for short batches, repeat volume and complex assemblies across the West Midlands." image={sourceImages.capacity} breadcrumbs={[{ label: "Capacity" }]} />
      <section className="section-pad bg-white">
        <div className="site-container grid gap-12 lg:grid-cols-2">
          <div><span className="eyebrow">Production scale</span><h2 className="section-title mt-5">Built for flexibility and response</h2><p className="mt-7 text-lg leading-8 text-mmg-muted">MMG’s published capacity information describes more than 70 progression coil-feed and single-action presses ranging from 25 to 350 tonnes, supported by hydraulic presses, drilling, riveting and tapping equipment.</p></div>
          <div className="grid grid-cols-2 gap-px bg-mmg-steel">{company.stats.map((stat) => <div key={stat.label} className="bg-mmg-offwhite p-6"><div className="font-heading text-5xl font-bold text-mmg-red"><StatNumber value={stat.value} suffix={stat.suffix} /></div><p className="mt-2 text-xs font-bold uppercase tracking-wider text-mmg-muted">{stat.label}</p></div>)}</div>
        </div>
      </section>
      <section className="section-pad bg-mmg-offwhite technical-grid-light">
        <div className="site-container grid items-center gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <div><span className="eyebrow">Supporting investment</span><h2 className="section-title mt-5">Capacity beyond the press shop</h2></div>
          <ul className="grid gap-4 md:grid-cols-2">{investments.map((item) => <li key={item} className="flex gap-3 bg-white p-5"><Check size={18} className="mt-1 shrink-0 text-mmg-red" /><span className="font-semibold">{item}</span></li>)}</ul>
        </div>
      </section>
      <CTASection />
    </>
  );
}
