import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { company, sourceImages } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact & Manufacturing Enquiry",
  description: "Contact Millennium Manufacturing Group about presswork, toolmaking, CNC machining, assembly, tube forming and wire forming requirements.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact MMG" title="Bring us your next manufacturing requirement" intro="Share the component, process, volume and timing. The MMG team can then route the enquiry to the right capability." image={sourceImages.components} breadcrumbs={[{ label: "Contact" }]} />
      <section className="section-pad bg-mmg-offwhite">
        <div className="site-container grid gap-10 lg:grid-cols-[.65fr_1.35fr]">
          <aside className="space-y-6">
            <div className="bg-mmg-charcoal p-7 text-white">
              <span className="text-xs font-extrabold uppercase tracking-widest text-white/75">Direct contact</span>
              <a href={company.phoneHref} className="mt-6 flex min-h-11 items-center gap-3 font-heading text-3xl font-bold"><Phone className="text-mmg-red" />{company.phone}</a>
              <a href={company.emailHref} className="mt-3 flex min-h-11 items-center gap-3 font-bold text-white/70 hover:text-white"><Mail className="text-mmg-red" />{company.email}</a>
            </div>
            {company.facilities.map((facility) => (
              <address key={facility.name} className="not-italic border-t-4 border-mmg-red bg-white p-6">
                <MapPin className="text-mmg-red" />
                <h2 className="mt-4 font-heading text-2xl font-bold uppercase">{facility.name}</h2>
                <p className="mt-3 leading-7 text-mmg-muted">{facility.lines.map((line) => <span key={line} className="block">{line}</span>)}</p>
              </address>
            ))}
            <div className="min-h-48 border border-mmg-steel bg-white p-6 technical-grid-light"><span className="text-xs font-extrabold uppercase tracking-widest text-mmg-red">West Midlands locations</span><p className="mt-4 leading-7 text-mmg-muted">A production footprint across West Bromwich and Birmingham. Interactive mapping can be connected for the production launch.</p></div>
          </aside>
          <div className="bg-white p-7 shadow-industrial md:p-10">
            <span className="eyebrow">Project enquiry</span>
            <h2 className="section-title mt-5">Tell us what you need to make</h2>
            <p className="mb-9 mt-5 max-w-2xl leading-7 text-mmg-muted">Fields marked as required must be completed. This redesign concept currently demonstrates the frontend experience only.</p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
