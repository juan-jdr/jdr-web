"use client";

import type { ComponentProps } from "react";

import { Button } from "@/components/ui/button";
import { useQuote } from "@/components/quote/quote-provider";

/** Botón que abre el cotizador rápido. */
export function QuoteTrigger({ onClick, ...props }: ComponentProps<typeof Button>) {
  const { openQuote } = useQuote();
  return (
    <Button
      type="button"
      onClick={(e) => {
        onClick?.(e);
        openQuote();
      }}
      {...props}
    />
  );
}
