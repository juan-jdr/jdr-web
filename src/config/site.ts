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

export const site = {
  name: "Multiservicios Técnicos JDR",
  shortName: "JDR",
  url: "https://serviciostecnicosjdr.cl",
  logo: "/brand/logo.png",

  whatsapp: {
    // TODO: número oficial de WhatsApp (formato internacional sin +, ej. 569XXXXXXXX).
    // En producción se lee de NEXT_PUBLIC_WHATSAPP_NUMBER; este valor es solo el respaldo.
    number: "TODO",
    defaultMessage: "Hola JDR 👋 Quiero cotizar",
  },

  socials: {
    instagram: "https://www.instagram.com/multiservi_tecnicos_jdr",
    tiktok: "TODO",
    google: "TODO",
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

  steps: [
    { title: "Mándanos una foto", description: "Por WhatsApp, con la cocina y la marca a la vista." },
    { title: "Te damos el precio", description: "Te decimos qué necesita y cuánto cuesta." },
    { title: "Agendamos en tu comuna", description: "Vamos a tu casa el día que te acomode." },
  ] satisfies Step[],

  // TODO: confirmar con JDR las comunas que realmente cubren (y si alguna tiene recargo).
  // Lista provisional de Santiago / RM solo para construir y probar el buscador.
  comunas: [
    { name: "Santiago", zone: "centro" },
    { name: "Estación Central", zone: "poniente" },
    { name: "Independencia", zone: "norte" },
    { name: "Recoleta", zone: "norte" },
    { name: "Ñuñoa", zone: "oriente" },
    { name: "Providencia", zone: "oriente" },
    { name: "Las Condes", zone: "oriente" },
    { name: "La Florida", zone: "sur" },
    { name: "Puente Alto", zone: "sur" },
    { name: "Maipú", zone: "poniente" },
    { name: "San Miguel", zone: "sur" },
    { name: "La Cisterna", zone: "sur" },
  ] satisfies Comuna[],

  // TODO: confirmar marcas con JDR y subir sus logos (SVG/PNG) a /public/brands.
  brands: [
    { name: "Vatti", logo: null },
    { name: "Kubli", logo: null },
    { name: "FDV", logo: null },
    { name: "Fensa", logo: null },
  ] satisfies Brand[],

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
