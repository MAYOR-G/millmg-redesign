import Image from "next/image";
import type { SiteImage } from "@/data/company";
import { Breadcrumbs } from "./breadcrumbs";

export function PageHero({ eyebrow, title, intro, image, breadcrumbs }: { eyebrow: string; title: string; intro: string; image: SiteImage; breadcrumbs: { label: string; href?: string }[] }) {
  return (
    <section className="relative min-h-[640px] overflow-hidden bg-mmg-charcoal pt-24 text-white">
      <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover opacity-55" />
      <div className="absolute inset-0 bg-gradient-to-r from-mmg-charcoal/95 via-mmg-charcoal/70 to-mmg-charcoal/20" />
      <div className="technical-grid absolute inset-0 opacity-30" />
      <div className="site-container relative z-10 flex min-h-[544px] flex-col justify-end py-24">
        <Breadcrumbs items={breadcrumbs} />
        <span className="eyebrow mt-10">{eyebrow}</span>
        <h1 className="display-title mt-5 max-w-5xl">{title}</h1>
        <p className="mt-7 max-w-2xl text-lg leading-8 text-white/75">{intro}</p>
      </div>
      <div className="absolute bottom-0 right-0 h-1 w-1/3 bg-mmg-red" />
    </section>
  );
}
