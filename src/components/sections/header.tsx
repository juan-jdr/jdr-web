import Image from "next/image";
import Link from "next/link";

import { HeaderShell } from "@/components/sections/header-shell";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { site } from "@/config/site";

export function Header() {
  return (
    <HeaderShell>
      <Link href="/" className="flex min-h-11 items-center gap-2.5" aria-label={`${site.name}, inicio`}>
        <Image src={site.logo} alt="" width={44} height={44} className="size-10 transition-[width,height] duration-300 group-data-[compact=true]/header:size-8" priority />
        <span className="text-lg font-bold tracking-tight">{site.shortName}</span>
      </Link>
      <div className="md:hidden">
        <WhatsAppButton source="header" iconOnly label="Cotizar por WhatsApp" />
      </div>
      <div className="hidden md:block">
        <WhatsAppButton source="header" size="sm" />
      </div>
    </HeaderShell>
  );
}
