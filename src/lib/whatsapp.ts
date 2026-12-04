import { site, type ServiceId } from "@/config/site";

export interface WhatsAppLinkOptions {
  /** Servicio por el que se consulta; pre-escribe su mensaje. */
  service?: ServiceId;
  /** Comuna del cliente; se agrega al mensaje. */
  comuna?: string;
  /** De qué botón viene el clic (hero, service_card, sticky_bar, final_cta…). Se usa para tracking en la fase 4. */
  source: string;
  /** Mensaje completo; si se entrega, ignora service y comuna. */
  message?: string;
}

/** Número en formato internacional sin "+". Vacío mientras sea un TODO. */
export function getWhatsAppNumber(): string {
  const raw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || site.whatsapp.number;
  return raw.replace(/\D/g, "");
}

export function buildWhatsAppMessage({
  service,
  comuna,
  message,
}: Omit<WhatsAppLinkOptions, "source">): string {
  if (message) return message;
  const found = service ? site.services.find((s) => s.id === service) : undefined;
  const base: string = found?.waMessage ?? site.whatsapp.defaultMessage;
  if (!comuna) return base;
  const sentence = /[.!?]$/.test(base.trim()) ? base.trim() : `${base.trim()}.`;
  return `${sentence} Estoy en ${comuna}.`;
}

/**
 * Único punto donde se arman los links de WhatsApp de la página.
 * Sin número configurado devuelve `https://wa.me/?text=…`, que abre WhatsApp para elegir contacto.
 */
export function buildWhatsAppUrl(options: WhatsAppLinkOptions): string {
  const text = encodeURIComponent(buildWhatsAppMessage(options));
  const number = getWhatsAppNumber();
  return `https://wa.me/${number}?text=${text}`;
}
