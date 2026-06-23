import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Phone } from "lucide-react";
import { CTASection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { company, siteUrl } from "@/data/company";
import { getService, services } from "@/data/services";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return { title: service.title, description: service.seoDescription, alternates: { canonical: `/services/${slug}` } };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const related = service.related.map(getService).filter(Boolean);
  const schema = { "@context": "https://schema.org", "@type": "Service", name: service.title, description: service.seoDescription, provider: { "@type": "Organization", name: company.name, url: siteUrl }, areaServed: "United Kingdom", url: `${siteUrl}/services/${service.slug}` };
  return (
    <>
      <PageHero eyebrow={`Capability ${service.index}`} title={service.title} intro={service.strapline} image={service.image} breadcrumbs={[{ label: "Services", href: "/services" }, { label: service.shortTitle }]} />
      <section className="section-pad bg-white">
        <div className="site-container grid gap-12 lg:grid-cols-[1fr_340px]">
          <div>
            <span className="eyebrow">Overview</span>
            <h2 className="section-title mt-5">Manufacturing capability that connects</h2>
            <div className="mt-8 space-y-5 text-lg leading-8 text-mmg-muted">{service.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            <div className="mt-12 grid gap-8 md:grid-cols-2">
              <div className="bg-mmg-offwhite p-7"><h3 className="font-heading text-3xl font-bold uppercase">Key capabilities</h3><ul className="mt-6 space-y-3">{service.capabilities.map((item) => <li key={item} className="flex gap-3"><Check size={17} className="mt-1 shrink-0 text-mmg-red" />{item}</li>)}</ul></div>
              <div className="bg-mmg-charcoal p-7 text-white"><h3 className="font-heading text-3xl font-bold uppercase">Suitable applications</h3><ul className="mt-6 space-y-3 text-white/70">{service.applications.map((item) => <li key={item} className="flex gap-3"><Check size={17} className="mt-1 shrink-0 text-mmg-red" />{item}</li>)}</ul></div>
            </div>
          </div>
          <aside className="h-fit border-t-4 border-mmg-red bg-mmg-offwhite p-7 lg:sticky lg:top-36">
            <span className="text-xs font-extrabold uppercase tracking-widest text-mmg-red">Talk to manufacturing</span>
            <h2 className="mt-3 font-heading text-3xl font-bold uppercase">Is this capability right for your requirement?</h2>
            <p className="mt-4 leading-7 text-mmg-muted">Share the component, material, volume and timescale with the MMG team.</p>
            <Link href="/contact" className="button-primary mt-6 w-full">Make an enquiry <ArrowRight size={17} /></Link>
            <a href={company.phoneHref} className="mt-3 flex min-h-12 items-center justify-center gap-2 border border-mmg-steel bg-white text-sm font-bold"><Phone size={17} />{company.phone}</a>
          </aside>
        </div>
      </section>
      <section className="section-pad bg-mmg-offwhite">
        <div className="site-container">
          <span className="eyebrow">Production route</span>
          <h2 className="section-title mt-5">Typical process</h2>
          <div className="mt-10 grid gap-px bg-mmg-steel md:grid-cols-3 lg:grid-cols-5">{service.processes.map((process, index) => <div key={process} className="bg-white p-6"><span className="font-heading text-5xl font-bold text-mmg-red">0{index + 1}</span><h3 className="mt-5 font-heading text-2xl font-bold uppercase">{process}</h3></div>)}</div>
        </div>
      </section>
      <section className="section-pad bg-mmg-charcoal text-white">
        <div className="site-container">
          <span className="eyebrow text-white">Related services</span>
          <div className="mt-10 grid gap-px bg-white/15 md:grid-cols-3">{related.map((item) => item && <Link key={item.slug} href={`/services/${item.slug}`} className="bg-mmg-charcoal p-7 hover:bg-mmg-graphite"><span className="text-xs font-bold text-white">{item.index}</span><h3 className="mt-3 font-heading text-3xl font-bold uppercase">{item.shortTitle}</h3><p className="mt-3 text-sm leading-6 text-white/60">{item.summary}</p></Link>)}</div>
        </div>
      </section>
      <CTASection />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
