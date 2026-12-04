# JDR — Landing one page

Landing de venta para **Multiservicios Técnicos JDR** (vitrocerámicas, cambio de vidrio y termos a domicilio en la RM). Un solo objetivo: que el cliente llegue a WhatsApp a cotizar. Dominio: `serviciostecnicosjdr.cl`.

Reglas del proyecto: [CLAUDE.md](CLAUDE.md). Plan por fases: [ROADMAP.md](ROADMAP.md).

## Estado (04-12-2026)

| Fase | Estado |
|---|---|
| 0 Setup | Hecha (falta conectar Vercel: requiere repo en GitHub) |
| 1 Sistema de diseño | Hecha |
| 2 Secciones de la landing | Hecha |
| 3 Cotizador rápido | Hecha |
| 4 Tracking y SEO | **Siguiente** |
| 5 QA y salida | Pendiente |
| 6 Reseñas reales | Pendiente |
| 7 Puente con la app interna | Pendiente |

## Cómo correrlo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # corre lint + check anti-mayúsculas (prebuild)
```

`/design` es una guía de estilo que solo existe en desarrollo.

## iCloud

El repo vive en iCloud Drive. `node_modules` y `.next` son **symlinks** a `node_modules.nosync` y `.next.nosync` para que no se sincronicen. Después de un `npm install` o `shadcn add`, npm puede reemplazar el symlink por una carpeta real. Si pasa:

```bash
rm -rf node_modules.nosync && mv node_modules node_modules.nosync && ln -s node_modules.nosync node_modules
```

## Estructura

- `src/config/site.ts`: **todo** el contenido y los datos del negocio (teléfono, servicios, comunas, FAQ, textos del cotizador). Ningún dato vive en los componentes.
- `src/components/sections/*`: una sección por archivo. `ui/*`: shadcn y piezas base. `quote/*`: cotizador.
- `src/lib/whatsapp.ts`: único lugar que arma links `wa.me` (`buildWhatsAppUrl`).
- `src/lib/leads.ts`: lógica del cotizador. `submitLead()` es el único punto de salida (hoy guarda en `localStorage` con UTM; en la fase 7 hará POST a la app).
- `src/lib/reviews/*`: reseñas. Las ficticias solo se renderizan fuera de producción.
- `scripts/check-no-uppercase.mjs`: falla el build si aparece `uppercase` (regla de diseño).

## Decisiones tomadas

- WhatsApp: `56950408201` (`NEXT_PUBLIC_WHATSAPP_NUMBER` lo sobrescribe).
- Comunas: las 52 de la Región Metropolitana.
- Precios: no se muestran por ahora.
- Marcas del carrusel: vacío hasta que JDR las entregue (la sección no se muestra).
- Marcas del cotizador (provisorias): Fensa, Vatti, Kubli, FDV, Otra, No sé. Termo y Otro saltan el paso de platos.
- Logo: PNG (`public/brand/logo.png`); no existe SVG.
- Reseñas: 3 ficticias solo en desarrollo; en producción no se muestra la sección hasta tener reales.

## Pendiente de JDR

Logos de marcas, garantía, horario, tiempo de servicio, medios de pago, links de TikTok y Google, logo SVG, URLs indexadas del Shopify (para los 301), IDs de GA4 y Meta Pixel, y confirmar la lista de marcas del cotizador. Todo está marcado como `TODO:` en `site.ts`.

## Ojo antes de lanzar

- `/privacidad` está enlazada en el footer pero aún da 404 (fase 4).
- Sin probar en iPhone/Android reales ni en el navegador interno de Instagram (fase 5).
- Subir el repo a GitHub y conectar Vercel.
