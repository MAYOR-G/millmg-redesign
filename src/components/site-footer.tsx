import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { sectors } from "@/data/sectors";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-mmg-charcoal text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 whitespace-nowrap font-display text-[7vw] font-semibold uppercase text-white/[.045]">Millennium Manufacturing Group</div>
      <div className="site-container relative grid gap-16 pb-24 pt-32 lg:grid-cols-[1.3fr_.8fr_.8fr_1.2fr]">
        <div>
          <div className="relative h-20 w-40 bg-[var(--paper)] p-2"><Image src="/images/source/mmg-logo.png" alt="Millennium Manufacturing Group" fill sizes="160px" className="object-contain p-2 grayscale" /></div>
          <p className="mt-8 max-w-sm text-sm leading-7 text-[#99999F]">{company.description}</p>
        </div>
        <div>
          <h2 className="font-heading text-sm font-bold uppercase tracking-[.08em] text-white">Capabilities</h2>
          <ul className="mt-8 space-y-4 text-sm uppercase tracking-[.05em] text-[#99999F]">{services.map((service) => <li key={service.slug}><Link className="inline-block hover:translate-x-1 hover:text-white" href={`/services/${service.slug}`}>{service.shortTitle}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className="font-heading text-sm font-bold uppercase tracking-[.08em] text-white">Sectors</h2>
          <ul className="mt-8 space-y-4 text-sm uppercase tracking-[.05em] text-[#99999F]">{sectors.map((sector) => <li key={sector.name}><Link className="inline-block hover:translate-x-1 hover:text-white" href="/sectors">{sector.name}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className="font-heading text-sm font-bold uppercase tracking-[.08em] text-white">Contact MMG</h2>
          <div className="mt-8 space-y-5 text-sm text-[#99999F]">
            <a href={company.phoneHref} className="flex gap-3 hover:translate-x-1 hover:text-white"><Phone size={17} className="shrink-0 text-white/60" />{company.phone}</a>
            <a href={company.emailHref} className="flex gap-3 hover:translate-x-1 hover:text-white"><Mail size={17} className="shrink-0 text-white/60" />{company.email}</a>
            <div className="flex gap-3"><MapPin size={17} className="shrink-0 text-white/60" /><span>West Bromwich & Birmingham<br />West Midlands, United Kingdom</span></div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="site-container flex flex-col gap-6 py-8 text-xs uppercase tracking-[.05em] text-[#99999F] md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Millennium Manufacturing Group. Redesign concept.</span>
          <div className="flex items-center gap-6">
            <Link href="/environmental-policy" className="hover:text-white">Environmental policy</Link>
            <Link href="/contact" className="hover:text-white">Contact</Link>
            <a href="#main-content" aria-label="Back to top" className="grid size-10 place-items-center rounded-full border border-white/20 hover:-translate-y-1 hover:border-white hover:text-white"><ArrowUp size={16} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
