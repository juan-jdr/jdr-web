import { ArrowUpRight } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { buttonVariants } from "@/components/ui/button";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { site, type Service } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const layout: Record<string, string> = {
  "cambio-vidrio": "col-span-2 md:col-span-2 md:row-span-2",
  "cocina-nueva": "col-span-1 md:col-span-2",
  reparacion: "col-span-1 md:col-span-1",
  termos: "col-span-2 md:col-span-1",
};

const variants = {
  "cambio-vidrio": "yellow",
  "cocina-nueva": "dark",
  reparacion: "white",
  termos: "tinted",
} as const;

function ServiceCard({ service }: { service: Service }) {
  const dark = service.id === "cocina-nueva";
  return (
    <Card
      asChild
      variant={variants[service.id]}
      interactive
      className={cn("h-full min-h-44 justify-between gap-6 p-5 md:p-8", service.featured && "min-h-60 md:min-h-96")}
    >
      <a
        href={buildWhatsAppUrl({ service: service.id, source: "service_card" })}
        target="_blank"
        rel="noopener noreferrer"
        data-source="service_card"
        data-service={service.id}
        aria-label={`Cotizar ${service.name} por WhatsApp`}
      >
        <div className="flex flex-col items-start gap-3">
          {service.featured && <Chip variant="dark">Lo más pedido</Chip>}
          <h3 className={cn("text-heading font-bold", service.featured && "md:text-title")}>{service.name}</h3>
          <p className={cn("max-w-[26ch] text-pretty", dark ? "text-white/70" : "text-jdr-black/70")}>{service.short}</p>
          {typeof service.priceFrom === "number" && (
            <p className="text-sm font-semibold">Desde ${service.priceFrom.toLocaleString("es-CL")}</p>
          )}
        </div>
        <span
          aria-hidden="true"
          className={cn(
            buttonVariants({ variant: dark ? "icon-circle-inverse" : "icon-circle", size: "icon" }),
            "self-end"
          )}
        >
          <ArrowUpRight />
        </span>
      </a>
    </Card>
  );
}

export function Services() {
  return (
    <section id="servicios" className="mx-auto w-full max-w-[1200px] scroll-mt-20 px-5 py-10 md:px-8 md:py-16">
      <Reveal>
        <SectionHeading chip="Servicios" title="Lo que" bold="arreglamos" description="Toca un servicio y te abrimos el chat con el mensaje listo." />
      </Reveal>
      <Stagger className="mt-8 grid grid-cols-2 gap-3 md:mt-12 md:grid-cols-4 md:gap-4">
        {site.services.map((s) => (
          <StaggerItem key={s.id} className={layout[s.id]}>
            <ServiceCard service={s} />
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
