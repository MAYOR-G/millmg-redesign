import type { Metadata } from "next";
import { CheckCircle2, FileCheck2, ScanLine, ShieldCheck } from "lucide-react";
import { CTASection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { sourceImages } from "@/data/company";

export const metadata: Metadata = {
  title: "Quality-Led Metal Manufacturing",
  description: "MMG’s ISO 9001:2015-accredited quality systems, inspection facilities, metrology and PPAP documentation.",
  alternates: { canonical: "/quality" },
};

const capabilities = [
  { icon: ShieldCheck, title: "ISO 9001:2015", text: "The current MMG quality page states accreditation to ISO 9001:2015." },
  { icon: ScanLine, title: "Measurement", text: "Co-ordinate measurement machinery and a FARO measuring arm support inspection." },
  { icon: FileCheck2, title: "PPAP", text: "Production Part Approval Process documentation is available with sample parts." },
  { icon: CheckCircle2, title: "Formal systems", text: "Quality processes span the initial enquiry through to delivered parts and assemblies." },
];

export default function QualityPage() {
  return (
    <>
      <PageHero eyebrow="Quality" title="Right first time is the only way" intro="Formal systems, capable inspection and a quality-led production culture from enquiry through to delivery." image={sourceImages.quality} breadcrumbs={[{ label: "Quality" }]} />
      <section className="section-pad bg-white">
        <div className="site-container grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div><span className="eyebrow">Quality standard</span><h2 className="section-title mt-5">Measured, documented and production-focused</h2></div>
          <div className="space-y-5 text-lg leading-8 text-mmg-muted"><p>MMG’s current quality statement records accreditation to ISO 9001:2015 and describes formal quality systems followed by its workforce.</p><p>Inspection capability includes co-ordinate measuring equipment, a FARO measuring arm and PPAP documentation. These systems support the accuracy, repeatability and evidence required by industrial procurement teams.</p></div>
        </div>
        <div className="site-container mt-14 grid gap-px bg-mmg-steel md:grid-cols-2 lg:grid-cols-4">{capabilities.map(({ icon: Icon, title, text }) => <article key={title} className="bg-mmg-offwhite p-7"><Icon size={36} className="text-mmg-red" /><h3 className="mt-6 font-heading text-3xl font-bold uppercase">{title}</h3><p className="mt-3 leading-7 text-mmg-muted">{text}</p></article>)}</div>
      </section>
      <section className="bg-mmg-charcoal py-16 text-white technical-grid">
        <div className="site-container border-l-4 border-mmg-red pl-7"><p className="max-w-5xl font-heading text-3xl font-semibold uppercase leading-tight md:text-5xl">Quality is presented as an operating discipline—not an unsupported badge wall.</p></div>
      </section>
      <CTASection />
    </>
  );
}
