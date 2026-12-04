import type { QuoteNeedId } from "@/config/site";
import { getWhatsAppNumber } from "@/lib/whatsapp";

export interface LeadData {
  /** Código corto y legible, ej. JDR-7K3P. Será el ID del lead en la fase 7. */
  ref: string;
  need: QuoteNeedId;
  needLabel: string;
  comuna: string;
  /** null = "No sé" o no aplica */
  brand: string | null;
  /** null = "No sé" o no aplica */
  plates: number | null;
}

const STORAGE_KEY = "jdr:lead";
// Sin 0/O/1/I para que se pueda dictar sin confusiones.
const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

export function generateRef(): string {
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  return `JDR-${Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join("")}`;
}

export function buildLeadMessage(lead: LeadData): string {
  const parts = [lead.needLabel, lead.comuna];
  if (lead.brand) parts.push(lead.brand === "Otra" ? "otra marca" : lead.brand);
  if (lead.plates) parts.push(`${lead.plates} platos`);
  return `Hola JDR 👋 Quiero cotizar: ${parts.join(" · ")}. Les mando una foto. (ref: ${lead.ref})`;
}

function readAttribution(): Record<string, string> {
  const out: Record<string, string> = {};
  const params = new URLSearchParams(window.location.search);
  params.forEach((value, key) => {
    if (key.startsWith("utm_") || key === "gclid" || key === "fbclid") out[key] = value;
  });
  return out;
}

export interface SubmitResult {
  url: string;
}

/**
 * Único punto de salida del cotizador.
 * Fase 3: guarda el lead en localStorage y arma el link de WhatsApp.
 * Fase 7: aquí mismo se agrega el POST al backend (sin bloquear WhatsApp si falla).
 */
export function submitLead(lead: LeadData): SubmitResult {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...lead, attribution: readAttribution(), createdAt: new Date().toISOString() })
    );
  } catch {
    // Modo privado o almacenamiento lleno: nunca bloquear la conversión.
  }
  const number = getWhatsAppNumber();
  const url = `https://wa.me/${number}?text=${encodeURIComponent(buildLeadMessage(lead))}`;
  return { url };
}

