import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ServiceCard } from "@/components/service-card";
import { CTASection } from "@/components/cta-section";
import { services, supportingServices } from "@/data/services";
import { sourceImages } from "@/data/company";

export const metadata: Metadata = {
  title: "Manufacturing Services",
  description: "Explore MMG presswork, toolmaking, CNC machining, welding, assembly, tube forming and wire forming capabilities.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Manufacturing capabilities" title="Services engineered around supply" intro="A connected set of metal manufacturing processes delivered through two West Midlands facilities." image={sourceImages.factory} breadcrumbs={[{ label: "Services" }]} />
      <section className="section-pad bg-mmg-offwhite technical-grid-light">
        <div className="site-container grid gap-5 md:grid-cols-2">{services.map((service) => <ServiceCard key={service.slug} service={service} />)}</div>
      </section>
      <section className="section-pad bg-white">
        <div className="site-container">
          <span className="eyebrow">Supporting capabilities</span>
          <h2 className="section-title mt-5 max-w-4xl">More than four core processes</h2>
          <div className="mt-12 grid gap-px bg-mmg-steel md:grid-cols-2 lg:grid-cols-4">{supportingServices.map((item) => <article key={item.title} className="bg-mmg-offwhite p-7"><h3 className="font-heading text-3xl font-bold uppercase">{item.title}</h3><p className="mt-4 leading-7 text-mmg-muted">{item.text}</p></article>)}</div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
