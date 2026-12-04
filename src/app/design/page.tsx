import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { SectionHeading } from "@/components/section-heading";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Guía de estilo",
  robots: { index: false, follow: false },
};

const swatches = [
  { name: "Amarillo JDR", value: "#F9BB0A", cls: "bg-jdr-yellow", text: "text-jdr-black" },
  { name: "Negro", value: "#0A0A0A", cls: "bg-jdr-black", text: "text-jdr-white" },
  { name: "Blanco", value: "#FFFFFF", cls: "bg-jdr-white border border-jdr-border", text: "text-jdr-black" },
  { name: "Neutro cálido", value: "#F4F3EF", cls: "bg-jdr-bg border border-jdr-border", text: "text-jdr-black" },
  { name: "Amarillo suave", value: "#FFF1C2", cls: "bg-jdr-yellow-soft", text: "text-jdr-black" },
  { name: "Gris texto", value: "#6B6B6B", cls: "bg-jdr-muted", text: "text-jdr-white" },
  { name: "Borde", value: "#E6E4DE", cls: "bg-jdr-border", text: "text-jdr-black" },
];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-5">
      <h2 className="text-heading font-bold">{title}</h2>
      {children}
    </section>
  );
}

// Guía de estilo interna: solo existe en desarrollo, en producción responde 404.
export default function DesignPage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main className="mx-auto flex w-full max-w-[1200px] flex-col gap-14 px-5 py-10 md:px-8 md:py-16">
      <header className="flex items-center gap-4">
        <Image src={site.logo} alt="Logo JDR" width={64} height={64} className="size-16" priority />
        <div>
          <p className="text-sm text-jdr-muted">Guía de estilo · solo desarrollo</p>
          <h1 className="text-display font-normal">
            Sistema de <strong className="font-bold">diseño</strong>
          </h1>
        </div>
      </header>

      <Block title="Colores">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {swatches.map((s) => (
            <div key={s.name} className={`flex h-24 flex-col justify-end rounded-card p-4 ${s.cls} ${s.text}`}>
              <span className="text-sm font-semibold">{s.name}</span>
              <span className="text-xs opacity-80">{s.value}</span>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Tipografía">
        <Card variant="white" className="gap-4">
          <p className="text-display font-normal">
            ¿Se rompió tu <strong className="font-bold">vitrocerámica?</strong>
          </p>
          <p className="text-title font-normal">
            Cómo <strong className="font-bold">funciona</strong>
          </p>
          <p className="text-heading font-bold">Cambio de vidrio</p>
          <p className="text-lead text-jdr-muted">Te decimos con una foto si es el vidrio o la cocina.</p>
          <p className="text-base">Texto base de 16 px. Lorem ipsum para ver el interlineado y el peso regular.</p>
        </Card>
      </Block>

      <Block title="Botones">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary">Cotizar ahora</Button>
          <Button variant="dark">Ver servicios</Button>
          <Button variant="outline">Más info</Button>
          <Button variant="ghost">Cancelar</Button>
          <Button variant="icon-circle" aria-label="Ir">
            <ArrowUpRight />
          </Button>
          <Button variant="icon-circle-inverse" aria-label="Ir">
            <ArrowRight />
          </Button>
          <Button variant="primary" disabled>
            Deshabilitado
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Pequeño (44 px)</Button>
          <Button>Normal (48 px)</Button>
          <Button size="lg">Grande (56 px)</Button>
        </div>
      </Block>

      <Block title="WhatsApp">
        <div className="flex flex-wrap items-center gap-3">
          <WhatsAppButton source="design_primary" />
          <WhatsAppButton source="design_dark" variant="dark" />
          <WhatsAppButton source="design_outline" variant="outline" size="sm">
            Escríbenos
          </WhatsAppButton>
          <WhatsAppButton source="design_lg" size="lg" service="cambio-vidrio" />
          <WhatsAppButton source="design_icon" iconOnly />
        </div>
      </Block>

      <Block title="Chips">
        <div className="flex flex-wrap gap-2">
          <Chip>Cambio de vidrio</Chip>
          <Chip variant="tinted">Cocina nueva</Chip>
          <Chip variant="yellow">Destacado</Chip>
          <Chip variant="dark">Termos</Chip>
          <Chip variant="outline">Outline</Chip>
          <Chip size="interactive" asChild>
            <button type="button">Interactivo (44 px)</button>
          </Chip>
        </div>
      </Block>

      <Block title="Tarjetas">
        <div className="grid gap-4 md:grid-cols-2">
          <Card variant="yellow" interactive className="min-h-56 justify-between">
            <div>
              <Chip variant="dark">Más pedido</Chip>
              <p className="mt-4 text-heading font-bold">Cambio de vidrio</p>
              <p className="mt-1 max-w-[28ch]">Vidrio nuevo para tu vitrocerámica.</p>
            </div>
            <Button variant="icon-circle" className="self-end" aria-label="Cotizar cambio de vidrio">
              <ArrowUpRight />
            </Button>
          </Card>
          <Card variant="dark" interactive className="min-h-56 justify-between">
            <div>
              <p className="text-heading font-bold">Cocina nueva</p>
              <p className="mt-1 max-w-[28ch] text-white/70">Instalación incluida.</p>
            </div>
            <Button variant="icon-circle-inverse" className="self-end" aria-label="Cotizar cocina nueva">
              <ArrowUpRight />
            </Button>
          </Card>
          <Card variant="white" interactive className="min-h-40 justify-between">
            <p className="text-heading font-bold">Reparación</p>
            <p className="text-jdr-muted">No enciende o falla.</p>
          </Card>
          <Card variant="tinted" className="min-h-40 justify-between">
            <p className="text-heading font-bold">Termos</p>
            <p className="text-jdr-muted">Reparación e instalación.</p>
          </Card>
        </div>
      </Block>

      <Block title="Encabezado de sección">
        <div className="grid gap-4 md:grid-cols-2">
          <Card variant="white">
            <SectionHeading chip="Cómo funciona" title="Tres pasos," bold="sin vueltas" description="Mándanos una foto y te respondemos con el precio." />
          </Card>
          <Card variant="dark">
            <SectionHeading tone="dark" chip="Cobertura" title="¿Llegan a mi" bold="comuna?" description="Busca tu comuna y te confirmamos al tiro." />
          </Card>
        </div>
      </Block>

      <Block title="Imagen del hero (next/image)">
        <div className="relative aspect-[4/3] w-full max-w-xl overflow-hidden rounded-card-lg">
          <Image src={site.hero.image} alt={site.hero.imageAlt} fill sizes="(min-width: 768px) 576px, 100vw" className="object-cover" />
        </div>
      </Block>

      <Block title="Animaciones (Reveal y Stagger)">
        <Reveal>
          <Card variant="tinted">Aparezco con fade y slide al entrar en pantalla.</Card>
        </Reveal>
        <Stagger className="grid gap-3 sm:grid-cols-3">
          {["Foto", "Precio", "Agenda"].map((t, i) => (
            <StaggerItem key={t}>
              <Card variant={i === 1 ? "yellow" : "white"}>
                <span className="text-heading font-bold">{i + 1}. {t}</span>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>
      </Block>
    </main>
  );
}
