"use client";

import { useId, useMemo, useState } from "react";
import { MapPin, Search } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { SectionHeading } from "@/components/section-heading";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { Reveal } from "@/components/motion/reveal";
import { site } from "@/config/site";

const normalize = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

export function Coverage() {
  const inputId = useId();
  const [query, setQuery] = useState("");
  const q = normalize(query);

  const matches = useMemo(
    () => (q ? site.comunas.filter((c) => normalize(c.name).includes(q)) : site.comunas),
    [q]
  );
  const exact = site.comunas.find((c) => normalize(c.name) === q);
  const shown = matches.slice(0, 12);

  return (
    <section id="cobertura" className="mx-auto w-full max-w-[1200px] scroll-mt-20 px-5 py-10 md:px-8 md:py-16">
      <Card variant="tinted" className="gap-8 p-6 md:grid md:grid-cols-2 md:gap-12 md:p-12">
        <Reveal>
          <SectionHeading chip="Cobertura" title="¿Llegan a mi" bold="comuna?" description="Trabajamos en toda la Región Metropolitana. Busca la tuya." />
        </Reveal>

        <div className="flex flex-col gap-4">
          <label htmlFor={inputId} className="sr-only">
            Busca tu comuna
          </label>
          <div className="relative">
            <Search aria-hidden="true" className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-jdr-muted" />
            <input
              id={inputId}
              type="search"
              autoComplete="off"
              inputMode="search"
              placeholder="Busca tu comuna…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-14 w-full rounded-pill border border-jdr-border bg-jdr-white pl-12 pr-5 text-base outline-none placeholder:text-jdr-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jdr-black"
            />
          </div>

          <div aria-live="polite" className="min-h-14">
            {q && exact && (
              <div className="flex flex-col items-start gap-3 rounded-card bg-jdr-white p-5">
                <p className="flex items-center gap-2 text-lead font-bold">
                  <MapPin aria-hidden="true" className="size-5" /> Sí, llegamos a {exact.name}
                </p>
                <WhatsAppButton source="coverage" comuna={exact.name} size="sm">
                  Cotizar en {exact.name}
                </WhatsAppButton>
              </div>
            )}
            {q && !exact && matches.length === 0 && (
              <div className="flex flex-col items-start gap-3 rounded-card bg-jdr-white p-5">
                <p className="text-lead font-bold">No encontramos “{query.trim()}” en la lista</p>
                <p className="text-jdr-muted">Escríbenos y lo revisamos contigo.</p>
                <WhatsAppButton source="coverage" size="sm" />
              </div>
            )}
          </div>

          {matches.length > 0 && !exact && (
            <ul className="flex flex-wrap gap-2" aria-label="Comunas">
              {shown.map((c) => (
                <li key={c.name}>
                  <Chip size="interactive" variant="default" asChild>
                    <button type="button" onClick={() => setQuery(c.name)}>
                      {c.name}
                    </button>
                  </Chip>
                </li>
              ))}
              {matches.length > shown.length && (
                <li className="self-center px-2 text-sm text-jdr-muted">y {matches.length - shown.length} más</li>
              )}
            </ul>
          )}
        </div>
      </Card>
    </section>
  );
}
