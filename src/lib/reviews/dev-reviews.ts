import type { Review } from "./types";

/**
 * RESEÑAS FICTICIAS, solo para ver cómo se ve la sección durante el desarrollo.
 * Nunca se renderizan en producción (ver `get-reviews.ts`). Se reemplazan en la fase 6.
 */
export const devReviews: Review[] = [
  {
    author: "Camila R.",
    rating: 5,
    text: "Me cambiaron el vidrio en mi casa en menos de una hora. Quedó como nueva.",
    date: "2026-10-12",
    source: "dev",
  },
  {
    author: "Jorge M.",
    rating: 5,
    text: "Mandé la foto por WhatsApp y en minutos tenía el precio. Muy claros.",
    date: "2026-09-28",
    source: "dev",
  },
  {
    author: "Francisca T.",
    rating: 4,
    text: "Llegaron puntuales y dejaron todo limpio. Recomendados.",
    date: "2026-11-03",
    source: "dev",
  },
];
