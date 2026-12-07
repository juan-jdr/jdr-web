# JDR — Landing one page (Next.js)

Landing de venta de servicios para **Multiservicios Técnicos JDR** (reparación e instalación de cocinas vitrocerámicas, cambio de vidrio y termos, a domicilio en Santiago / RM). Reemplaza el Shopify anterior. **Un solo objetivo de conversión: llegar a WhatsApp a cotizar.** No hay carrito, login ni pagos.

Dominio: `serviciostecnicosjdr.cl`. La app interna vivirá después en `app.serviciostecnicosjdr.cl` (otro proyecto). Esta landing debe quedar lista para conectarse a ella (ver `ROADMAP.md`, fase 7).

Lee `ROADMAP.md` antes de empezar y trabaja fase por fase. Marca los checkboxes al terminar cada tarea.

## Stack
- Next.js (App Router, última estable) + TypeScript estricto
- Tailwind CSS + shadcn/ui (solo los componentes que se usen: Sheet/Drawer, Accordion, Select, Button, Badge)
- Motion (`motion/react`) para animaciones de UI. GSAP solo si una animación concreta lo justifica (p. ej. marquee o scroll complejo); no cargar ambos sin motivo
- `next/font` para tipografías, `next/image` para imágenes
- Deploy en Vercel. Páginas estáticas (SSG); nada de runtime de servidor salvo lo indicado en fases 6 y 7
- Antes de usar la API de una librería, consulta su doc actual (Context7 o la doc oficial): las versiones cambian

## Reglas de diseño (no negociables)
1. **Mobile first.** Se diseña y prueba primero a 375–390 px. El tráfico viene de anuncios de Instagram/Facebook en el teléfono. Desktop es una adaptación, no al revés.
2. **Nunca texto en mayúsculas** para títulos, subtítulos, eyebrows ni botones ("Lo que prometemos", no "LO QUE PROMETEMOS"). Prohibido `uppercase` de Tailwind y `text-transform: uppercase`. Sentence case siempre.
3. Interfaz rápida y moderna: tarjetas con radios grandes (24–32 px), chips tipo píldora, tipografía grande y con peso contrastado (regular + bold en la misma frase), mucho aire. Referencia visual: apps tipo "dashboard card" (bloques apilados de colores planos, botones circulares con iconos de flecha).
4. El CTA de WhatsApp siempre está a un pulgar de distancia: barra fija inferior en mobile después del hero.
5. Áreas táctiles ≥ 44 px. Contraste AA. Respetar `prefers-reduced-motion`.
6. Animaciones sutiles y cortas (200–500 ms): fade/slide al entrar en viewport, stagger en tarjetas, micro-interacción en botones. Nunca animar el elemento LCP del hero ni bloquear el contenido detrás de una animación.

## Marca
- Amarillo JDR `#F9BB0A` (color principal, fondos de tarjetas destacadas, CTA)
- Negro `#0A0A0A` (texto, tarjetas oscuras, barra inferior)
- Blanco `#FFFFFF` y neutro cálido `#F4F3EF` (fondo de página)
- Grises para texto secundario: `#6B6B6B`, bordes `#E6E4DE`
- Verde WhatsApp `#25D366` solo en el ícono de WhatsApp, no como color de marca
- Logo: `public/brand/logo.png` (casco amarillo + rayo, hexágono). Pedir SVG si está disponible
- Tipografía sugerida: una grotesca limpia (Geist, Inter Tight o similar vía `next/font`)

## Contenido
- Todo el contenido editable (teléfono, servicios, comunas, marcas, FAQ, textos) vive en `src/config/site.ts`. Ningún dato de negocio queda escrito dentro de los componentes. Esto prepara la landing para volverse plantilla multi-cliente de HYPER.
- Tono: cercano, chileno neutro, tuteo. Frases cortas. Emojis con moderación.
- **No inventar reseñas, cifras, precios ni testimonios.** Si falta un dato, usar un `TODO:` visible en el config y avisar. Las reseñas de ejemplo solo existen en desarrollo y nunca se renderizan en producción.

## Convenciones
- Componentes en `src/components/sections/*` (una sección = un archivo) y `src/components/ui/*` (shadcn)
- Nombres de archivos de imágenes en kebab-case, sin acentos ni espacios
- Commits pequeños por tarea
- Antes de cerrar una fase: `npm run build` sin errores, sin warnings de tipos, revisión visual a 390 px y 1440 px

## Ojo
- El proyecto vive en `~/dev/jdr-website`, fuera de iCloud. No moverlo a iCloud Drive ni a otra carpeta sincronizada: corrompe `node_modules`.
- Remote `origin` = `https://github.com/juan-jdr/jdr-web.git`. Push solo con el token de la cuenta `hyperagencia` (ver README). La cuenta `luisaidadigital` no debe participar en este proyecto.
- Vercel es del dueño del repo (`juan-jdr`). Un push a `main` dispara el deploy: pedir OK a Luis antes de hacer push.
