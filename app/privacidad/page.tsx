import type { Metadata } from "next";
import PaginaInstitucional from "@/components/PaginaInstitucional";
import { privacidad } from "@/lib/institucional";

export const metadata: Metadata = {
  title: privacidad.nombre,
  description: privacidad.descripcion,
  alternates: { canonical: privacidad.ruta },
};

export default function Privacidad() {
  return <PaginaInstitucional pagina={privacidad} />;
}
