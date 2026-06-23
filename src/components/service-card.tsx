import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/data/services";

export function ServiceCard({ service, className = "" }: { service: Service; className?: string }) {
  return (
    <article className={`group image-zoom relative min-h-[520px] overflow-hidden bg-mmg-charcoal text-white ${className}`}>
      <Image src={service.image.src} alt={service.image.alt} fill sizes="(max-width: 768px) 88vw, 50vw" className="object-cover brightness-[.78] saturate-[.72]" />
      <div className="absolute inset-0 bg-gradient-to-t from-mmg-charcoal via-mmg-charcoal/20 to-transparent transition-colors duration-[350ms] group-hover:from-mmg-charcoal" />
      <Link href={`/services/${service.slug}`} className="absolute inset-0 flex flex-col justify-end p-8 lg:p-10" aria-label={`View ${service.shortTitle} capability`}>
        <span className="text-xs font-extrabold tracking-[.12em] text-white/70">{service.index} / CAPABILITY</span>
        <h3 className="mt-3 font-display text-4xl font-semibold uppercase lg:text-5xl">{service.shortTitle}</h3>
        <p className="mt-4 max-w-md translate-y-2 leading-7 text-white/70 opacity-80 transition-[opacity,transform] duration-[350ms] group-hover:translate-y-0 group-hover:opacity-100">{service.summary}</p>
        <span className="mt-6 inline-flex min-h-11 items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-white">
          View capability <ArrowRight size={17} className="transition-transform duration-[350ms] group-hover:translate-x-1" />
        </span>
      </Link>
      <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-mmg-red transition-[width] duration-[350ms] group-hover:w-full" />
    </article>
  );
}
