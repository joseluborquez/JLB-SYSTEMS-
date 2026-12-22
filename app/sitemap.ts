import type { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/config";
import { paginasInstitucionales } from "@/lib/institucional";
import { proyectos } from "@/lib/proyectos";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE_URL, priority: 1 },
    { url: `${BASE_URL}/soluciones/agentes-whatsapp`, priority: 0.8 },
    { url: `${BASE_URL}/casos`, priority: 0.8 },
    { url: `${BASE_URL}/resena`, priority: 0.3 },
    ...paginasInstitucionales.map((p) => ({
      url: `${BASE_URL}${p.ruta}`,
      priority: 0.5,
    })),
    ...proyectos.map((p) => ({
      url: `${BASE_URL}/casos/${p.id}`,
      priority: 0.7,
    })),
  ];
}
