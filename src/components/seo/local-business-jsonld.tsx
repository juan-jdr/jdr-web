import { site } from "@/config/site";
import { getWhatsAppNumber } from "@/lib/whatsapp";
import { isTodo } from "@/lib/todo";

/** Datos estructurados del negocio. Solo incluye lo que existe: sin dirección ni valoraciones inventadas. */
export function LocalBusinessJsonLd() {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? site.url;
  const number = getWhatsAppNumber();
  const sameAs = Object.values(site.socials).filter((u) => !isTodo(u));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${base}/#negocio`,
    name: site.name,
    url: base,
    image: `${base}${site.logo}`,
    logo: `${base}${site.logo}`,
    description: site.seo.description,
    ...(number ? { telephone: `+${number}` } : {}),
    areaServed: site.comunas.map((c) => ({ "@type": "AdministrativeArea", name: `${c.name}, Región Metropolitana` })),
    makesOffer: site.services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, description: s.description },
    })),
    ...(sameAs.length ? { sameAs } : {}),
    ...(isTodo(site.hours) ? {} : { openingHours: site.hours }),
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />;
}
