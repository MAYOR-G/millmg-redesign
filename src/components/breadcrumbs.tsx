import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/60">
        <li><Link href="/" className="hover:text-white">Home</Link></li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <ChevronRight size={13} aria-hidden="true" />
            {item.href ? <Link href={item.href} className="hover:text-white">{item.label}</Link> : <span aria-current="page" className="text-white">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
