import type { Metadata } from "next";
import AuditoriaReal from "@/components/AuditoriaReal";
import CierreHome from "@/components/CierreHome";
import ComoTrabajamos from "@/components/ComoTrabajamos";
import HeroInicio from "@/components/HeroInicio";
import QuienYPreguntas from "@/components/QuienYPreguntas";
import ResultadosInicio from "@/components/ResultadosInicio";
import SolucionesInicio from "@/components/SolucionesInicio";
import { jsonLdOrganizacion, jsonLdSitio, serializarJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Portada: qué hacemos, cómo, un ejemplo real, qué construimos, resultados y
// contacto. El contenido está en lib/portada.ts y lib/modulos.ts. Las reseñas
// completas viven en /casos.
export default function Home() {
  return (
    <>
      {[jsonLdOrganizacion, jsonLdSitio].map((datos) => (
        <script
          key={datos["@id"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializarJsonLd(datos) }}
        />
      ))}
      <HeroInicio />
      <ComoTrabajamos />
      <AuditoriaReal />
      <SolucionesInicio />
      <ResultadosInicio />
      <QuienYPreguntas />
      <CierreHome />
    </>
  );
}
