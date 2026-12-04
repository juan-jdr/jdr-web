"use client";

import { useId, useMemo, useState } from "react";
import { Search } from "lucide-react";

import { OptionButton } from "@/components/quote/option-button";
import { site } from "@/config/site";

const normalize = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

interface ComunaPickerProps {
  value: string;
  onSelect: (comuna: string) => void;
}

/** Select con búsqueda: filtra mientras escribes, sin tildes. Si no está en la lista, deja usar lo escrito. */
export function ComunaPicker({ value, onSelect }: ComunaPickerProps) {
  const inputId = useId();
  const [query, setQuery] = useState("");
  const q = normalize(query);
  const matches = useMemo(() => (q ? site.comunas.filter((c) => normalize(c.name).includes(q)) : site.comunas), [q]);

  return (
    <div className="flex flex-col gap-3">
      <label htmlFor={inputId} className="sr-only">
        Busca tu comuna
      </label>
      <div className="relative">
        <Search aria-hidden="true" className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-jdr-muted" />
        <input
          id={inputId}
          type="search"
          autoComplete="off"
          placeholder="Busca tu comuna…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-14 w-full rounded-pill border border-jdr-border bg-jdr-white pl-12 pr-5 text-base outline-none placeholder:text-jdr-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jdr-black"
        />
      </div>

      <ul className="flex max-h-[42dvh] flex-col gap-2 overflow-y-auto overscroll-contain pr-1" aria-label="Comunas">
        {matches.map((c) => (
          <li key={c.name}>
            <OptionButton selected={value === c.name} onClick={() => onSelect(c.name)} className="min-h-12 py-2">
              {c.name}
            </OptionButton>
          </li>
        ))}
        {matches.length === 0 && (
          <li className="flex flex-col gap-2 rounded-3xl bg-jdr-yellow-soft p-4">
            <p className="font-bold">No encontramos “{query.trim()}” en la lista</p>
            <p className="text-sm text-jdr-muted">Puedes seguir igual y lo revisamos en el chat.</p>
            <OptionButton onClick={() => onSelect(query.trim())}>Usar “{query.trim()}”</OptionButton>
          </li>
        )}
      </ul>
    </div>
  );
}
