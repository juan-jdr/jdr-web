import Image from "next/image";
import Link from "next/link";

import { site } from "@/config/site";
import { isTodo } from "@/lib/todo";

export function Footer() {
  const { socials } = site;
  const links = [
    { label: "Instagram", href: socials.instagram },
    { label: "TikTok", href: socials.tiktok },
  ].filter((l) => !isTodo(l.href));

  return (
    // pb extra en mobile para que la barra fija no tape el contenido
    <footer className="mx-auto w-full max-w-[1200px] px-5 pb-32 pt-10 md:px-8 md:pb-12">
      <div className="flex flex-col gap-6 border-t border-jdr-border pt-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Image src={site.logo} alt="" width={40} height={40} className="size-10" />
          <p className="font-bold">{site.name}</p>
        </div>
        <nav aria-label="Pie de página" className="flex flex-wrap gap-x-6 gap-y-1">
          {links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:underline">
              {l.label}
            </a>
          ))}
          <Link href="/privacidad" className="inline-flex min-h-11 items-center hover:underline">
            Política de privacidad
          </Link>
        </nav>
      </div>
      <p className="mt-4 text-sm text-jdr-muted">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  );
}
