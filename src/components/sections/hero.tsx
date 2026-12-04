import Image from "next/image";

import { Chip } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { site } from "@/config/site";

/** Sin animación en el título ni en la imagen: son el LCP. */
export function Hero() {
  const { hero } = site;
  return (
    <section id="hero" className="mx-auto w-full max-w-[1200px] px-5 pb-10 pt-4 md:px-8 md:pb-16 md:pt-10">
      <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
        <div className="flex min-w-0 flex-col items-start gap-5">
          <Chip variant="tinted">{hero.eyebrow}</Chip>
          <h1 className="text-display font-normal">
            {hero.title} <strong className="font-bold">{hero.titleBold}</strong>
          </h1>
          <p className="max-w-[34ch] text-pretty text-lead text-jdr-muted">{hero.subtitle}</p>

          <ul
            aria-label="Servicios"
            className="-mx-5 flex w-[calc(100%+2.5rem)] gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:w-auto md:flex-wrap md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {hero.chips.map((c) => (
              <li key={c}>
                <Chip variant="default" className="h-10 px-4 text-base">
                  {c}
                </Chip>
              </li>
            ))}
          </ul>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <WhatsAppButton source="hero" size="lg" className="w-full justify-start sm:w-auto" />
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
              <a href="#servicios">{hero.secondaryCta}</a>
            </Button>
          </div>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-card-lg bg-jdr-border md:aspect-[5/6]">
          <Image
            src={hero.image}
            alt={hero.imageAlt}
            fill
            priority
            sizes="(min-width: 1200px) 560px, (min-width: 768px) 46vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
