type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Envía un evento a GA4. No hace nada (y nunca lanza) si GA no cargó o hay bloqueador. */
export function track(event: string, params: EventParams = {}): void {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", event, params);
  } catch {
    // El tracking nunca debe romper la página ni bloquear la conversión.
  }
}

export function trackWhatsAppClick(location: string, service?: string): void {
  track("whatsapp_click", { location, service });
}

export function trackQuoteStep(step: string, index: number): void {
  track("quote_step", { step, step_number: index + 1 });
}

export function trackLead(params: { need: string; comuna: string; ref: string }): void {
  track("generate_lead", { location: "cotizador", service: params.need, comuna: params.comuna, ref: params.ref });
}
