import type { Review } from "./types";
import { devReviews } from "./dev-reviews";

/**
 * Fase 2: solo hay reseñas de ejemplo y únicamente en desarrollo.
 * Fase 6: aquí se conecta el proveedor real (Google Places). En producción, sin reseñas reales
 * devuelve [] y la sección no se muestra.
 */
export function getReviews(): Review[] {
  if (process.env.NODE_ENV !== "production") return devReviews;
  return [];
}
