import type { Metadata } from "next";
import CasosFiltrables from "@/components/CasosFiltrables";
import CierreAgenda from "@/components/CierreAgenda";
import EncabezadoPagina from "@/components/EncabezadoPagina";
import Testimonios from "@/components/Testimonios";
import { proyectos } from "@/lib/proyectos";
import { getTestimoniosAprobados } from "@/lib/testimonios";
import { container, section } from "@/lib/ui";

// Las reseñas se aprueban a mano: basta con revalidar cada hora.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Casos",
  alternates: { canonical: "/casos" },
  description:
    "Proyectos reales de JLB Systems: agentes de WhatsApp, integraciones y plataformas a medida, con la situación inicial, lo implementado y el resultado.",
};

export default async function Casos() {
  const testimonios = await getTestimoniosAprobados();

  return (
    <>
      <EncabezadoPagina
        eyebrow="Casos"
        titulo="Del problema"
        tituloSecundario="al resultado."
        descripcion="Filtra por módulo para ver cómo se aplicó cada solución en negocios reales."
      />
      <section className={section}>
        <div className={container}>
          <CasosFiltrables casos={proyectos} />
        </div>
      </section>
      <Testimonios testimonios={testimonios} />
      <CierreAgenda />
    </>
  );
}
