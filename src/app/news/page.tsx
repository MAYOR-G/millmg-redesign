import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { sourceImages } from "@/data/company";

export const metadata: Metadata = {
  title: "News & Insights",
  description: "Archive news from Millennium Manufacturing Group and future manufacturing insights.",
  alternates: { canonical: "/news" },
};

export default function NewsPage() {
  return (
    <>
      <PageHero eyebrow="News & insights" title="From the MMG archive" intro="Published company news retained accurately, with no invented announcements or case studies." image={sourceImages.factory} breadcrumbs={[{ label: "News" }]} />
      <section className="section-pad bg-mmg-offwhite">
        <div className="site-container">
          <article className="max-w-4xl border-t-4 border-mmg-red bg-white p-7 shadow-industrial md:p-12">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-mmg-muted"><CalendarDays size={16} />24 June 2015 · Archive</div>
            <h2 className="mt-5 font-heading text-4xl font-bold uppercase leading-tight md:text-6xl">Jobs saved as Millennium Assemblies acquires Birmingham’s JJ Engineering</h2>
            <p className="mt-6 text-lg leading-8 text-mmg-muted">The current MMG website reports that 39 Birmingham manufacturing jobs were saved in an acquisition that created one of the region’s largest independent metal pressings firms.</p>
            <Link href="http://www.millmg.co.uk/jobs-saved-as-millennium-assemblies-acquires-birminghams-jj-engineering/" className="mt-7 inline-flex min-h-11 items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-mmg-red hover:text-mmg-dark">Read original archive item <ArrowUpRight size={17} /></Link>
          </article>
        </div>
      </section>
      <CTASection />
    </>
  );
}
