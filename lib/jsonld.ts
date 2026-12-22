import { BASE_URL, config } from "@/lib/config";
import { modulos } from "@/lib/modulos";
import { hero } from "@/lib/portada";

// Datos estructurados de la portada (schema.org). Solo hechos que el sitio ya
// muestra: sin calificaciones ni datos que no estén confirmados.
export const jsonLdOrganizacion = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${BASE_URL}/#organizacion`,
  name: config.marca,
  legalName: config.empresa,
  url: BASE_URL,
  description: `Implementación de IA para empresas. ${hero.descripcion}`,
  image: `${BASE_URL}/og/portada.png`,
  sameAs: config.redes.map((r) => r.href),
  email: config.email,
  telephone: `+${config.numero}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: config.direccion.calle,
    addressLocality: config.direccion.comuna,
    addressRegion: config.direccion.region,
    addressCountry: "CL",
  },
  // Términos que también aparecen en la portada.
  knowsAbout: [
    "Agentes de WhatsApp con IA",
    "Implementación de IA para empresas",
    "Integraciones",
    "Plataformas a medida",
  ],
  founder: {
    "@type": "Person",
    name: config.persona,
    sameAs: [config.linkedin],
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: `+${config.numero}`,
    email: config.email,
    availableLanguage: "es",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios",
    itemListElement: modulos.map((m) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: m.nombre,
        description: m.resumen,
        ...(m.href ? { url: `${BASE_URL}${m.href}` } : {}),
      },
    })),
  },
};

export const jsonLdSitio = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_URL}/#sitio`,
  name: config.marca,
  alternateName: "jlbsystems.cl",
  url: BASE_URL,
  inLanguage: "es",
  publisher: { "@id": `${BASE_URL}/#organizacion` },
};

/** Escapa "<" para que ningún texto pueda cerrar la etiqueta script. */
export const serializarJsonLd = (datos: object) =>
  JSON.stringify(datos).replace(/</g, "\\u003c");
