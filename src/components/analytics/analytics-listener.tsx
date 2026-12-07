"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/attribution";
import { trackWhatsAppClick } from "@/lib/analytics";

/**
 * Un solo listener para toda la página: cada CTA de WhatsApp ya trae data-source y data-service.
 * Además guarda los UTM/gclid/fbclid al aterrizar.
 */
export function AnalyticsListener() {
  useEffect(() => {
    captureAttribution();

    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a[data-source]");
      if (!link || !link.href.includes("wa.me")) return;
      trackWhatsAppClick(link.dataset.source ?? "desconocido", link.dataset.service);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
