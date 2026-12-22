// Catálogo de módulos que pueden salir de una auditoría. Fuente única de la
// portada y de /soluciones.

export interface Modulo {
  id: string;
  /** El problema, en la voz del cliente, que este módulo resuelve. */
  dolor: string;
  nombre: string;
  resumen: string;
  /** Cuándo conviene, según el diagnóstico. */
  cuandoConviene: string;
  /** Página propia; solo el agente de WhatsApp la tiene. */
  href?: string;
}

export const modulos: Modulo[] = [
  {
    id: "ia-equipo",
    dolor: "Queremos usar IA y no sabemos por dónde partir.",
    nombre: "IA para el equipo",
    resumen:
      "Conectamos Claude u otra IA a tus herramientas y capacitamos a tu equipo con sus propias tareas.",
    cuandoConviene: "Hay tareas de oficina repetitivas o con mucho texto.",
  },
  {
    id: "integraciones",
    dolor: "Los datos se copian a mano de una herramienta a otra.",
    nombre: "Integraciones",
    resumen:
      "Conectamos tus sistemas para que cada dato se escriba una sola vez.",
    cuandoConviene:
      "El equipo ya usa herramientas que funcionan y conviene conectar.",
  },
  {
    id: "plataforma",
    dolor: "Ninguna herramienta resuelve mi proceso.",
    nombre: "Plataformas a medida",
    resumen:
      "Construimos un sistema propio, hecho para tu forma de trabajar.",
    cuandoConviene: "La auditoría descarta las alternativas existentes.",
  },
  {
    id: "agente-whatsapp",
    dolor: "Se me escapan consultas y ventas por responder tarde.",
    nombre: "Agentes de WhatsApp con IA",
    resumen: "Un agente responde, agenda y hace seguimiento a cualquier hora.",
    cuandoConviene:
      "Hay consultas repetidas o leads que se enfrían por respuesta lenta.",
    href: "/soluciones/agentes-whatsapp",
  },
  {
    id: "meta-ads",
    dolor:
      "Tengo un producto que funciona y no me llegan suficientes clientes.",
    nombre: "Campañas Meta Ads",
    resumen: "Llevamos personas interesadas a tu WhatsApp y medimos de dónde llega cada una.",
    cuandoConviene:
      "Hay producto validado y capacidad para atender más demanda.",
  },
];

export const nombreModulo: Record<string, string> = {
  "agente-whatsapp": "Agentes de WhatsApp",
  integraciones: "Integraciones",
  plataforma: "Plataformas a medida",
};
