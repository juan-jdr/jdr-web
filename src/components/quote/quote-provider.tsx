"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import { QuoteSheet } from "@/components/quote/quote-sheet";

interface QuoteContextValue {
  openQuote: () => void;
}

const QuoteContext = createContext<QuoteContextValue | null>(null);

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error("useQuote debe usarse dentro de <QuoteProvider>");
  return ctx;
}

/** Monta el cotizador una sola vez; cualquier botón lo abre con `useQuote().openQuote()`. */
export function QuoteProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openQuote = useCallback(() => setOpen(true), []);
  const value = useMemo(() => ({ openQuote }), [openQuote]);

  return (
    <QuoteContext.Provider value={value}>
      {children}
      <QuoteSheet open={open} onOpenChange={setOpen} />
    </QuoteContext.Provider>
  );
}
