import type { Metadata } from "next";
import PaginaInstitucional from "@/components/PaginaInstitucional";
import { contacto } from "@/lib/institucional";

export const metadata: Metadata = {
  title: contacto.nombre,
  description: contacto.descripcion,
  alternates: { canonical: contacto.ruta },
};

export default function Contacto() {
  return <PaginaInstitucional pagina={contacto} />;
}
