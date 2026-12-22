import type { Metadata } from "next";
import PaginaInstitucional from "@/components/PaginaInstitucional";
import { nosotros } from "@/lib/institucional";

export const metadata: Metadata = {
  title: nosotros.nombre,
  description: nosotros.descripcion,
  alternates: { canonical: nosotros.ruta },
};

export default function Nosotros() {
  return <PaginaInstitucional pagina={nosotros} />;
}
