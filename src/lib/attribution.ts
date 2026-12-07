const FIRST_KEY = "jdr:attr:first";
const LAST_KEY = "jdr:attr:last";

export type Attribution = Record<string, string>;

function fromUrl(): Attribution {
  const out: Attribution = {};
  new URLSearchParams(window.location.search).forEach((value, key) => {
    if (key.startsWith("utm_") || key === "gclid" || key === "fbclid") out[key] = value.slice(0, 200);
  });
  return out;
}

/** Guarda los parámetros de campaña al aterrizar: primera visita (no se pisa) y última. */
export function captureAttribution(): void {
  try {
    const current = fromUrl();
    if (Object.keys(current).length === 0) return;
    const stamped = { ...current, landing: window.location.pathname, at: new Date().toISOString() };
    if (!localStorage.getItem(FIRST_KEY)) localStorage.setItem(FIRST_KEY, JSON.stringify(stamped));
    localStorage.setItem(LAST_KEY, JSON.stringify(stamped));
  } catch {
    // Modo privado o sin almacenamiento: seguimos sin atribución.
  }
}

function read(key: string): Attribution | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Attribution) : null;
  } catch {
    return null;
  }
}

export function getAttribution(): { first: Attribution | null; last: Attribution | null; current: Attribution } {
  return { first: read(FIRST_KEY), last: read(LAST_KEY), current: fromUrl() };
}
