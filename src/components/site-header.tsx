"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { sectors } from "@/data/sectors";

const nav = [
  { label: "About", href: "/about" },
  { label: "Quality", href: "/quality" },
  { label: "Capacity", href: "/capacity" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [sectorsOpen, setSectorsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const mobilePanel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.dataset.menuOpen = String(open);
    if (open) closeButton.current?.focus();
    return () => { delete document.body.dataset.menuOpen; };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setServicesOpen(false);
        setSectorsOpen(false);
        trigger.current?.focus();
      }
      if (event.key === "Tab" && open && mobilePanel.current) {
        const focusable = [...mobilePanel.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")];
        const first = focusable[0];
        const last = focusable.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-[350ms] ${scrolled ? "border-black/5 bg-[rgba(252,252,250,.88)] text-mmg-charcoal shadow-[0_12px_40px_rgba(15,15,17,.08)] backdrop-blur-xl" : "border-transparent bg-transparent text-white"}`}>
      <div className="site-container flex h-24 items-center justify-between">
        <Link href="/" aria-label="Millennium Manufacturing Group home" className={`relative h-14 w-[126px] shrink-0 transition-[filter,opacity] duration-[350ms] ${scrolled ? "" : "brightness-[1.06]"}`}>
          <Image src="/images/source/mmg-logo.png" alt="Millennium Manufacturing Group" fill sizes="126px" className="object-contain" priority />
        </Link>
        <nav className="hidden items-center gap-6 xl:gap-8 lg:flex" aria-label="Main navigation">
          <div className="relative">
            <button
              ref={trigger}
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              onClick={() => { setServicesOpen((value) => !value); setSectorsOpen(false); }}
              className="group flex min-h-11 items-center gap-1 text-sm font-bold uppercase tracking-[.05em] hover:text-mmg-red"
            >
              <span className="relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-mmg-red after:transition-[width] after:duration-[350ms] group-hover:after:w-full">Services</span>
              <ChevronDown size={15} className={`transition-transform duration-[350ms] ${servicesOpen ? "rotate-180" : ""}`} />
            </button>
            <div
              id="services-menu"
              className={`absolute left-1/2 top-[calc(100%+1rem)] w-[800px] -translate-x-1/2 border border-white/10 bg-mmg-charcoal p-6 text-white shadow-2xl transition-[opacity,transform,visibility] duration-[350ms] ${servicesOpen ? "visible translate-y-0 opacity-100" : "invisible translate-y-[10px] opacity-0"}`}
            >
              <div className="grid grid-cols-4 gap-4">
                {services.map((service) => (
                  <Link key={service.slug} href={`/services/${service.slug}`} onClick={() => setServicesOpen(false)} className="group block">
                    <span className="relative block aspect-[4/3] overflow-hidden">
                      <Image src={service.image.src} alt="" fill sizes="180px" className="object-cover opacity-75 transition-transform duration-[600ms] group-hover:scale-105" />
                    </span>
                    <span className="mt-3 block font-heading text-lg font-bold uppercase">{service.shortTitle}</span>
                    <span className="mt-1 block text-xs leading-5 text-white/55">{service.strapline}</span>
                  </Link>
                ))}
              </div>
              <Link href="/services" onClick={() => setServicesOpen(false)} className="mt-6 inline-flex text-xs font-extrabold uppercase tracking-widest text-white hover:translate-x-1 hover:text-mmg-red">View all capabilities →</Link>
            </div>
          </div>
          <div className="relative">
            <button type="button" aria-expanded={sectorsOpen} aria-controls="sectors-menu" onClick={() => { setSectorsOpen((value) => !value); setServicesOpen(false); }} className="group flex min-h-11 items-center gap-1 text-sm font-bold uppercase tracking-[.05em] hover:text-mmg-red">
              <span className="relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-mmg-red after:transition-[width] after:duration-[350ms] group-hover:after:w-full">Sectors</span>
              <ChevronDown size={15} className={`transition-transform duration-[350ms] ${sectorsOpen ? "rotate-180" : ""}`} />
            </button>
            <div id="sectors-menu" className={`absolute left-1/2 top-[calc(100%+1rem)] w-[680px] -translate-x-1/2 border border-white/10 bg-mmg-charcoal p-6 text-white shadow-2xl transition-[opacity,transform,visibility] duration-[350ms] ${sectorsOpen ? "visible translate-y-0 opacity-100" : "invisible translate-y-[10px] opacity-0"}`}>
              <div className="grid grid-cols-3 gap-4">
                {sectors.slice(0, 6).map((sector) => (
                  <Link key={sector.name} href="/sectors" onClick={() => setSectorsOpen(false)} className="group">
                    <span className="relative block aspect-[3/2] overflow-hidden"><Image src={sector.image.src} alt="" fill sizes="200px" className="object-cover opacity-70 transition-transform duration-[600ms] group-hover:scale-105" /></span>
                    <span className="mt-2 block font-heading text-base font-bold uppercase">{sector.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
          {nav.map((item) => <Link key={item.href} href={item.href} className="group flex min-h-11 items-center text-sm font-bold uppercase tracking-[.05em] hover:text-mmg-red"><span className="relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-mmg-red after:transition-[width] after:duration-[350ms] group-hover:after:w-full">{item.label}</span></Link>)}
        </nav>
        <div className="flex items-center gap-3">
          <span className="hidden xl:block"><Link href="/contact" className="button-primary">Make an enquiry</Link></span>
          <button type="button" aria-label="Open navigation" aria-expanded={open} onClick={() => setOpen(true)} className={`grid size-12 place-items-center border lg:hidden ${scrolled ? "border-black/10" : "border-white/35"}`}><Menu /></button>
        </div>
      </div>
      <div ref={mobilePanel} role="dialog" aria-modal="true" aria-label="Mobile navigation" className={`fixed inset-0 z-[60] overscroll-contain bg-mmg-charcoal text-white transition-[opacity,visibility] duration-200 lg:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}>
        <div className="flex h-full flex-col overflow-y-auto p-5">
          <div className="flex items-center justify-between border-b border-white/15 pb-5">
            <span className="font-display text-xl font-semibold uppercase tracking-wide">MMG / Navigation</span>
            <button ref={closeButton} type="button" aria-label="Close navigation" onClick={() => setOpen(false)} className="grid size-12 place-items-center border border-white/30"><X /></button>
          </div>
          <nav className="py-7" aria-label="Mobile navigation">
            <Link href="/" onClick={() => setOpen(false)} className="block border-b border-white/10 py-4 font-display text-3xl font-semibold uppercase">Home</Link>
            <Link href="/services" onClick={() => setOpen(false)} className="block border-b border-white/10 py-4 font-display text-3xl font-semibold uppercase text-mmg-red">Services</Link>
            {services.map((service) => <Link key={service.slug} href={`/services/${service.slug}`} onClick={() => setOpen(false)} className="block border-b border-white/10 py-3 pl-5 text-sm font-bold uppercase tracking-wide">{service.shortTitle}</Link>)}
            <Link href="/sectors" onClick={() => setOpen(false)} className="block border-b border-white/10 py-4 font-display text-3xl font-semibold uppercase">Sectors</Link>
            {nav.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="block border-b border-white/10 py-4 font-display text-3xl font-semibold uppercase">{item.label}</Link>)}
          </nav>
          <div className="mt-auto grid gap-3 border-t border-white/15 pt-5 text-sm">
            <a href={company.phoneHref} className="flex min-h-11 items-center gap-3"><Phone size={18} className="text-mmg-red" />{company.phone}</a>
            <a href={company.emailHref} className="flex min-h-11 items-center gap-3"><Mail size={18} className="text-mmg-red" />{company.email}</a>
            <Link href="/contact" onClick={() => setOpen(false)} className="button-primary mt-2">Make an enquiry</Link>
          </div>
        </div>
      </div>
    </header>
  );
}
