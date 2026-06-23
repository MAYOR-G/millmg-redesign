import Link from "next/link";
import { MessageSquareText } from "lucide-react";

export function MobileEnquiry() {
  return (
    <Link href="/contact" className="fixed bottom-4 right-4 z-40 flex min-h-12 items-center gap-2 bg-mmg-red px-4 text-xs font-extrabold uppercase tracking-wider text-white shadow-xl lg:hidden">
      <MessageSquareText size={17} /> Enquire
    </Link>
  );
}
