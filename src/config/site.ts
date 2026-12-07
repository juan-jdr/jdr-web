/**
 * Contenido editable de la landing. Ningún dato de negocio vive en los componentes.
 * Todo lo que empiece con "TODO:" falta confirmarlo con JDR; no se debe publicar así.
 */

export type ServiceId = "cambio-vidrio" | "cocina-nueva" | "reparacion" | "termos";

export interface Service {
  id: ServiceId;
  name: string;
  short: string;
  description: string;
  /** Precio "desde" en CLP. Solo se muestra si está definido. */
  priceFrom?: number;
  featured?: boolean;
  /** Mensaje que se pre-escribe en WhatsApp al tocar la tarjeta. */
  waMessage: string;
}

export interface Comuna {
  name: string;
  zone: "centro" | "norte" | "sur" | "oriente" | "poniente";
}

export interface Brand {
  name: string;
  /** Ruta en /public. null mientras no tengamos el logo. */
  logo: string | null;
}

export interface Step {
  title: string;
  description: string;
}

export interface Benefit {
  title: string;
  description: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export type QuoteNeedId = "cambio-vidrio" | "falla" | "cocina-nueva" | "termo" | "otro";

export interface QuoteNeed {
  id: QuoteNeedId;
  label: string;
  hint?: string;
  /** Si es false, el cotizador salta el paso de n.º de platos (no aplica). */
  asksPlates: boolean;
}

export interface QuotePlates {
  /** null = el cliente no sabe */
  value: 2 | 3 | 4 | null;
  label: string;
}

export const site = {
  name: "Multiservicios Técnicos JDR",
  shortName: "JDR",
  url: "https://serviciostecnicosjdr.cl",
  logo: "/brand/logo.png",

  whatsapp: {
    // Formato internacional sin "+". NEXT_PUBLIC_WHATSAPP_NUMBER, si existe, tiene prioridad.
    number: "56950408201",
    defaultMessage: "Hola JDR 👋 Quiero cotizar",
  },

  socials: {
    instagram: "https://www.instagram.com/multiservi_tecnicos_jdr",
    tiktok: "TODO",
    google: "TODO",
  },

  /** SEO: textos para buscadores y redes. Sentence case, sin inventar datos. */
  seo: {
    title: "Cambio de vidrio para vitrocerámica a domicilio en Santiago",
    description:
      "Cambiamos el vidrio de tu cocina vitrocerámica, reparamos fallas e instalamos cocinas y termos a domicilio en Santiago y la Región Metropolitana. Cotiza por WhatsApp con una foto.",
    keywords: [
      "cambio de vidrio vitrocerámica",
      "reparación cocina vitrocerámica",
      "servicio técnico vitrocerámica Santiago",
      "cambio de vidrio encimera",
      "reparación de termos",
    ],
    ogImageAlt: "Multiservicios Técnicos JDR: cambio de vidrio para vitrocerámica a domicilio",
  },

  hero: {
    eyebrow: "Servicio técnico a domicilio",
    title: "¿Se rompió tu",
    titleBold: "vitrocerámica?",
    subtitle: "Te decimos con una foto si es el vidrio o la cocina.",
    image: "/images/cocina-rota.jpg",
    imageAlt: "Cocina vitrocerámica con el vidrio quebrado",
    chips: ["Cambio de vidrio", "Cocina nueva", "Termos"],
    primaryCta: "Cotizar por WhatsApp",
    secondaryCta: "Cotizar en 30 segundos",
  },

  services: [
    {
      id: "cambio-vidrio",
      name: "Cambio de vidrio",
      short: "Vidrio nuevo para tu vitrocerámica",
      description: "Cambiamos el vidrio quebrado o rayado en tu casa.",
      featured: true,
      waMessage: "Hola JDR 👋 Quiero cotizar un cambio de vidrio para mi cocina vitrocerámica.",
    },
    {
      id: "cocina-nueva",
      name: "Cocina nueva",
      short: "Instalación incluida",
      description: "Te ayudamos a elegir e instalamos tu cocina nueva.",
      waMessage: "Hola JDR 👋 Quiero cotizar una cocina vitrocerámica nueva con instalación.",
    },
    {
      id: "reparacion",
      name: "Reparación",
      short: "No enciende o falla",
      description: "Diagnóstico y reparación de fallas eléctricas y de funcionamiento.",
      waMessage: "Hola JDR 👋 Mi cocina vitrocerámica no enciende o falla y quiero cotizar la reparación.",
    },
    {
      id: "termos",
      name: "Termos",
      short: "Reparación e instalación",
      description: "Reparamos e instalamos termos eléctricos.",
      waMessage: "Hola JDR 👋 Quiero cotizar un servicio para mi termo.",
    },
  ] satisfies Service[],

  /** Cotizador rápido (fase 3). Todo el texto del flujo vive aquí. */
  quote: {
    needs: [
      { id: "cambio-vidrio", label: "Cambio de vidrio", hint: "Quebrado o rayado", asksPlates: true },
      { id: "falla", label: "No enciende o falla", hint: "Reparación", asksPlates: true },
      { id: "cocina-nueva", label: "Cocina nueva", hint: "Con instalación", asksPlates: true },
      { id: "termo", label: "Termo", hint: "Reparación o instalación", asksPlates: false },
      { id: "otro", label: "Otro", hint: "Cuéntanos en el chat", asksPlates: false },
    ] satisfies QuoteNeed[],
    // TODO: confirmar marcas con JDR. "FDV" según el ROADMAP; ajustar si es otra.
    brands: ["Fensa", "Vatti", "Kubli", "FDV", "Otra", "No sé"],
    // Los clientes a veces no saben la marca ni los platos: siempre hay salida "No sé".
    unknownBrand: "No sé",
    plates: [
      { value: 2, label: "2 platos" },
      { value: 3, label: "3 platos" },
      { value: 4, label: "4 platos" },
      { value: null, label: "No sé, les mando foto" },
    ] satisfies QuotePlates[],
    photoNote: "No se sube aquí: es más rápido mandarla directo en el chat de WhatsApp.",
  },

  steps: [
    { title: "Mándanos una foto", description: "Por WhatsApp, con la cocina y la marca a la vista." },
    { title: "Te damos el precio", description: "Te decimos qué necesita y cuánto cuesta." },
    { title: "Agendamos en tu comuna", description: "Vamos a tu casa el día que te acomode." },
  ] satisfies Step[],

  // Las 52 comunas de la Región Metropolitana.
  // TODO: confirmar con JDR si alguna queda fuera o tiene recargo.
  comunas: [
    { name: "Alhué", zone: "poniente" },
    { name: "Buin", zone: "sur" },
    { name: "Calera de Tango", zone: "sur" },
    { name: "Cerrillos", zone: "poniente" },
    { name: "Cerro Navia", zone: "poniente" },
    { name: "Colina", zone: "norte" },
    { name: "Conchalí", zone: "norte" },
    { name: "Curacaví", zone: "poniente" },
    { name: "El Bosque", zone: "sur" },
    { name: "El Monte", zone: "poniente" },
    { name: "Estación Central", zone: "poniente" },
    { name: "Huechuraba", zone: "norte" },
    { name: "Independencia", zone: "norte" },
    { name: "Isla de Maipo", zone: "poniente" },
    { name: "La Cisterna", zone: "sur" },
    { name: "La Florida", zone: "sur" },
    { name: "La Granja", zone: "sur" },
    { name: "La Pintana", zone: "sur" },
    { name: "La Reina", zone: "oriente" },
    { name: "Lampa", zone: "norte" },
    { name: "Las Condes", zone: "oriente" },
    { name: "Lo Barnechea", zone: "oriente" },
    { name: "Lo Espejo", zone: "sur" },
    { name: "Lo Prado", zone: "poniente" },
    { name: "Macul", zone: "oriente" },
    { name: "Maipú", zone: "poniente" },
    { name: "María Pinto", zone: "poniente" },
    { name: "Melipilla", zone: "poniente" },
    { name: "Ñuñoa", zone: "oriente" },
    { name: "Padre Hurtado", zone: "poniente" },
    { name: "Paine", zone: "sur" },
    { name: "Pedro Aguirre Cerda", zone: "sur" },
    { name: "Peñaflor", zone: "poniente" },
    { name: "Peñalolén", zone: "oriente" },
    { name: "Pirque", zone: "sur" },
    { name: "Providencia", zone: "oriente" },
    { name: "Pudahuel", zone: "poniente" },
    { name: "Puente Alto", zone: "sur" },
    { name: "Quilicura", zone: "norte" },
    { name: "Quinta Normal", zone: "poniente" },
    { name: "Recoleta", zone: "norte" },
    { name: "Renca", zone: "norte" },
    { name: "San Bernardo", zone: "sur" },
    { name: "San Joaquín", zone: "sur" },
    { name: "San José de Maipo", zone: "sur" },
    { name: "San Miguel", zone: "sur" },
    { name: "San Pedro", zone: "poniente" },
    { name: "San Ramón", zone: "sur" },
    { name: "Santiago", zone: "centro" },
    { name: "Talagante", zone: "poniente" },
    { name: "Tiltil", zone: "norte" },
    { name: "Vitacura", zone: "oriente" },
  ] satisfies Comuna[],

  // Vacío a propósito: la sección de marcas no se muestra hasta tener los logos reales
  // (formato { name: "Vatti", logo: "/brands/vatti.svg" }).
  brands: [] as Brand[],

  whyUs: [
    { title: "A domicilio", description: "Vamos a tu casa, no tienes que mover la cocina." },
    { title: "Técnicos especialistas", description: "Trabajamos solo con cocinas vitrocerámicas y termos." },
    { title: "Repuestos de calidad", description: "TODO: confirmar si usan repuestos originales." },
    { title: "Garantía", description: "TODO: confirmar condiciones de garantía." },
  ] satisfies Benefit[],

  faq: [
    {
      q: "¿Cómo cotizo?",
      a: "Mándanos una foto por WhatsApp o usa el cotizador de 30 segundos. Te respondemos con el precio.",
    },
    {
      q: "¿Cambian el vidrio de mi cocina Vatti, Fensa, Kubli o FDV?",
      a: "Sí, trabajamos con esas marcas, entre otras. Mándanos una foto de la cocina por WhatsApp y te confirmamos el vidrio y el precio.",
    },
    {
      q: "¿Llegan a mi comuna?",
      a: "Busca tu comuna en la sección de cobertura. Si no aparece, escríbenos y lo revisamos.",
    },
    {
      q: "¿Cuánto demora el cambio de vidrio?",
      a: "TODO: confirmar tiempo de servicio con JDR.",
    },
    {
      q: "¿Tienen garantía?",
      a: "TODO: confirmar garantía con JDR.",
    },
    {
      q: "¿Qué medios de pago aceptan?",
      a: "TODO: confirmar medios de pago con JDR.",
    },
  ] satisfies FaqItem[],

  hours: "TODO: horario de atención",
  warrantyMonths: "TODO",
} as const;

export type Site = typeof site;
