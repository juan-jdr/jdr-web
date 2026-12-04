# Roadmap — Landing JDR

Objetivo: una one page demostrativa, rápida y mobile first, que lleve al usuario a WhatsApp a cotizar, con tracking listo para medir los anuncios y con espacio preparado para reseñas y para la futura app (`app.serviciostecnicosjdr.cl`).

Reglas de diseño y stack: ver `CLAUDE.md`.

---

## Estructura de la página (orden en mobile)

```
┌─────────────────────────────┐
│ [logo]              [ WA ]  │  Header mínimo, sticky, se achica al hacer scroll
├─────────────────────────────┤
│ Servicio técnico a domicilio│  Hero
│ ¿Se rompió tu               │  Título grande, mezcla regular + bold
│ vitrocerámica?              │
│ Te decimos con una foto si  │
│ es el vidrio o la cocina.   │
│ (Cambio de vidrio)(Cocina   │  Chips de servicio (scroll horizontal)
│ nueva)(Termos)              │
│ [ Cotizar por WhatsApp  ↗ ] │  CTA principal (amarillo)
│ [ Cotizar en 30 segundos ]  │  CTA secundario → abre cotizador
│ ┌─────────────────────────┐ │
│ │  foto antes / después   │ │  Imagen (cocina-rota.jpg)
│ └─────────────────────────┘ │
├─────────────────────────────┤
│ Vatti · Kubli · FDV · Fensa │  Marcas (marquee suave)
├─────────────────────────────┤
│ ┌───────────┐ ┌───────────┐ │  Servicios: bento de tarjetas
│ │ Cambio de │ │ Cocina    │ │  Cada tarjeta = CTA a WhatsApp
│ │ vidrio  ↗ │ │ nueva   ↗ │ │  con mensaje pre-escrito del servicio
│ └───────────┘ └───────────┘ │
│ ┌───────────┐ ┌───────────┐ │
│ │Reparación │ │ Termos  ↗ │ │
│ └───────────┘ └───────────┘ │
├─────────────────────────────┤
│ Cómo funciona               │  3 pasos: Foto → Precio → Agenda
│ ① Mándanos una foto         │  (tarjeta negra con números amarillos)
│ ② Te damos el precio        │
│ ③ Agendamos en tu comuna    │
├─────────────────────────────┤
│ ¿Llegan a mi comuna?        │  Cobertura: buscador + chips de comunas
│ [ Busca tu comuna…       ]  │  → "Sí, llegamos a Puente Alto" + CTA
├─────────────────────────────┤
│ Lo que dicen nuestros       │  Reseñas (slot preparado, ver fase 6)
│ clientes  ★ 4,9 Google      │
├─────────────────────────────┤
│ Por qué JDR                 │  Garantía, repuestos originales,
│                             │  técnicos especialistas, a domicilio
├─────────────────────────────┤
│ Preguntas frecuentes        │  Accordion
├─────────────────────────────┤
│ ¿Listo para arreglar tu     │  CTA final (tarjeta amarilla grande)
│ cocina?  [ WhatsApp ↗ ]     │
├─────────────────────────────┤
│ Footer: IG, TikTok, política│
│ de privacidad, © JDR        │
├═════════════════════════════┤
│ [ 💬 Cotizar por WhatsApp ] │  Barra fija inferior (aparece tras el hero)
└─────────────────────────────┘
```

En desktop: hero a 2 columnas (texto | imagen), servicios en grilla de 4, máximo ~1200 px de ancho. La barra inferior se reemplaza por el CTA del header.

---

## Fase 0 — Setup
- [x] Resolver el tema iCloud (ver `CLAUDE.md` → "Ojo") antes de instalar dependencias
- [x] Crear proyecto Next.js (TS, App Router, Tailwind, ESLint, `src/`, alias `@/*`)
- [x] Inicializar shadcn/ui
- [x] Instalar `motion` y `lucide-react`
- [x] Mover assets: `assets/logo.png` → `public/brand/logo.png`; `assets/IMGS BANNERS/*` → `public/images/` renombrados (`cocina-rota.jpg`, `reparacion.jpg`). Mantener `assets/web-screenshot.png` solo como referencia (no se publica)
- [x] Crear `src/config/site.ts` con la estructura completa (ver "Datos" al final) y `TODO:` donde falte info
- [x] `.env.example` con `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_META_PIXEL_ID`, `NEXT_PUBLIC_SITE_URL`
- [ ] Conectar a Vercel con preview deploys _(pendiente: requiere repo en GitHub)_

## Fase 1 — Sistema de diseño
- [x] Tokens en Tailwind / CSS variables: colores de marca, radios (`card: 28px`, `pill: 999px`), sombras suaves, escala tipográfica (títulos de 36–44 px en mobile)
- [x] Fuente vía `next/font`
- [x] Regla de lint o revisión: cero `uppercase` en el código
- [x] Componentes base: `Button` (variantes: primary amarillo, dark, ghost, icon-circle), `Chip`, `Card` (variantes: white, yellow, dark, tinted), `SectionHeading` (sentence case, opcional chip arriba), `WhatsAppButton`
- [x] Wrapper `Reveal` (Motion: fade + translateY al entrar en viewport, `once: true`, respeta reduced motion) y `Stagger` para listas

## Fase 2 — Secciones
Cada una en `src/components/sections/`, leyendo de `site.ts`.
- [x] `Header` sticky (logo + botón WhatsApp circular)
- [x] `Hero` (imagen con `priority`, sin animación en el título para no afectar LCP)
- [x] `Brands` (logos en escala de grises → color al hover; marquee CSS, sin JS si se puede)
- [x] `Services` (bento; tarjeta destacada amarilla para "Cambio de vidrio", que es ~70% del negocio)
- [x] `HowItWorks` (3 pasos)
- [x] `Coverage` (buscador de comunas con resultado sí/no + CTA con comuna pre-cargada)
- [x] `Reviews` (solo la UI y el estado vacío; datos en fase 6)
- [x] `WhyUs`
- [x] `Faq` (shadcn Accordion + JSON-LD `FAQPage`)
- [x] `FinalCta`
- [x] `Footer`
- [x] `StickyWhatsAppBar` (mobile, aparece al salir del hero, se oculta cuando el `FinalCta` está visible)

## Fase 3 — Cotizador rápido ("Cotizar en 30 segundos")
Bottom sheet (shadcn Drawer/Sheet) con 3–4 pasos de un toque cada uno, barra de progreso y botón atrás:
1. ¿Qué necesitas? → Cambio de vidrio / No enciende o falla / Cocina nueva / Termo / Otro
2. ¿En qué comuna estás? → select con búsqueda (comunas de `site.ts`)
3. Marca → chips con las marcas + "Otra" + "No sé"
4. N.º de platos → 2 / 3 / 4 / "No sé, les mando foto" (con ilustración simple)

Al terminar:
- [x] Generar mensaje de WhatsApp pre-escrito, p. ej.:
  `Hola JDR 👋 Quiero cotizar: Cambio de vidrio · Puente Alto · Vatti · 4 platos. Les mando una foto. (ref: JDR-XXXX)`
- [x] El código `ref` se genera en el cliente (corto, legible) y se guarda junto a los UTM en `localStorage`. En la fase 7 ese mismo código será el ID del lead en la base de datos
- [x] Abrir `https://wa.me/<numero>?text=<mensaje codificado>`
- [x] La foto **no** se sube en la web: en el teléfono es más fácil mandarla dentro del chat. El último paso lo dice claramente
- [x] Toda la lógica de envío pasa por una sola función `submitLead(data)` en `src/lib/leads.ts`. En esta fase solo arma el link; en la fase 7 además guarda en la base de datos. Así no hay que tocar la UI después

Todos los CTA de WhatsApp de la página usan un helper común `buildWhatsAppUrl({ service?, comuna?, source })` para que cada botón tenga su mensaje y su origen identificable.

## Fase 4 — Tracking y SEO
**Tracking**
- [ ] Capturar `utm_*`, `gclid`, `fbclid` al aterrizar y guardarlos (primera visita + última)
- [ ] GA4 (`@next/third-parties` o script con `next/script` `afterInteractive`)
- [ ] Meta Pixel (cargar después de la interacción o `lazyOnload` para no afectar el rendimiento)
- [ ] Evento `whatsapp_click` en cada CTA con parámetro `location` (hero, service_card, sticky_bar, cotizador, final_cta…) y `service`. En Pixel: `Contact`; al terminar el cotizador: `Lead`
- [ ] Evento `quote_step` por paso del cotizador (para ver dónde abandonan)

**SEO**
- [ ] `metadata` completa, Open Graph e imagen OG (1200×630) con marca
- [ ] JSON-LD `LocalBusiness` (nombre, teléfono, área de servicio = comunas, horario, `sameAs` IG/TikTok)
- [ ] `sitemap.ts`, `robots.ts`, `manifest`, favicon desde el logo
- [ ] Redirecciones 301 en `next.config` desde las URLs del Shopify (`/collections/*`, `/products/*`, `/pages/*`, `/blogs/*`) hacia `/` o hacia el ancla de la sección correspondiente. Pedir a Luis el listado de URLs indexadas o de destino de Google Ads
- [ ] `/privacidad`: página simple de política de privacidad (necesaria para los anuncios y para cuando se guarden leads)

## Fase 5 — QA y salida
- [ ] Lighthouse mobile ≥ 95 en Performance, Accessibility, Best Practices y SEO
- [ ] Presupuesto: LCP < 2,0 s en 4G, CLS < 0,05, JS inicial lo más bajo posible (revisar el bundle)
- [ ] Imágenes vía `next/image` con `sizes` correctos (AVIF/WebP automático)
- [ ] Probar en iPhone Safari y Android Chrome reales: los links `wa.me` abren la app; el navegador interno de Instagram y Facebook también funciona (probar desde una historia o anuncio de prueba)
- [ ] Navegación por teclado y lectores de pantalla en el cotizador
- [ ] Revisar todo el texto: cero mayúsculas sostenidas, cero `TODO:` visibles
- [ ] Conectar dominio en Vercel y desactivar Shopify solo cuando las redirecciones estén probadas
- [ ] Actualizar URLs de destino en Google Ads y Meta

## Fase 6 — Reseñas (después del lanzamiento)
La UI queda hecha en la fase 2; aquí se conectan los datos.
- [ ] Tipo común `Review { author, rating, text, date, source: 'google' | 'manual' | …, avatarUrl? }` e interfaz `getReviews(): Promise<Review[]>` en `src/lib/reviews/`
- [ ] Proveedor Google: Places API (Place Details) desde el servidor, con caché/ISR (p. ej. revalidar cada 24 h), sin exponer la API key. Ojo: Places solo devuelve un número reducido de reseñas por lugar; si se necesitan todas, evaluar Google Business Profile API (requiere aprobación) o un widget de terceros. Revisar los términos de atribución de Google
- [ ] Mostrar rating promedio + total + link "Ver todas en Google"
- [ ] Si no hay reseñas reales, la sección **no se muestra** en producción
- Requisito previo: que JDR tenga su ficha de Google Business Profile verificada

## Fase 7 — Puente hacia la app (`app.serviciostecnicosjdr.cl`)
Se hace cuando arranque el backend (Supabase multi-tenant según lo definido en el proyecto).
- [ ] `submitLead()` además hace `POST` a un endpoint (route handler o edge function) que crea el lead con: `ref`, servicio, comuna, marca, platos, UTM, gclid/fbclid, `tenant_id`, timestamp, consentimiento
- [ ] Checkbox de consentimiento de datos en el cotizador + link a `/privacidad`
- [ ] Si el guardado falla, igual se abre WhatsApp (nunca bloquear la conversión)
- [ ] Meta Conversions API y conversiones offline de Google Ads se disparan desde el backend, no desde la landing

---

## Datos que faltan (pedir a Luis / JDR)
- [x] Número de WhatsApp oficial (+56 9 5040 8201)
- [ ] Servicios definitivos y, si se quiere mostrar, precio "desde" por servicio
- [ ] Comunas que cubren (y si alguna tiene recargo)
- [ ] Marcas con las que trabajan + logos en SVG/PNG (Vatti, Kubli, FDV, Fensa, …)
- [ ] Garantía (meses), medios de pago, horario de atención
- [ ] Fotos reales de antes/después y de los técnicos trabajando; videos del Shopify si se quieren reutilizar
- [ ] Logo en SVG
- [ ] Links de Instagram, TikTok y ficha de Google
- [ ] Listado de URLs del Shopify con tráfico o usadas en anuncios (para las 301)

## Estructura sugerida de `src/config/site.ts`
```ts
export const site = {
  name: 'Multiservicios Técnicos JDR',
  url: 'https://serviciostecnicosjdr.cl',
  whatsapp: { number: 'TODO', defaultMessage: 'Hola JDR 👋 Quiero cotizar' },
  socials: { instagram: 'https://www.instagram.com/multiservi_tecnicos_jdr', tiktok: 'TODO', google: 'TODO' },
  hero: { eyebrow, title, titleBold, subtitle },
  services: [{ id, name, short, description, priceFrom?: number, featured?: boolean, waMessage }],
  steps: [...],
  comunas: [{ name, zone }],
  brands: [{ name, logo }],
  whyUs: [...],
  faq: [{ q, a }],
  hours: 'TODO',
  warrantyMonths: 'TODO',
} as const
```
