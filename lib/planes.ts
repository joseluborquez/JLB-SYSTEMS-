// Cuatro tramos, definidos por LO QUE HACE el agente, no por volumen.
// Conversaciones ilimitadas en los tres: el consumo de IA va a costo del
// cliente (ver CalculadoraIA).
//
// Implementación por tramo: $300 / $450 / $650 + IVA, divisible en las
// primeras 3 mensualidades con contrato mínimo de 3 meses.
//
// Si cambias un precio acá, cambia también el prompt del agente de WhatsApp.
export const tramos = [
  {
    nombre: "Básico",
    implementacion: "$300",
    mensualidad: "$120",
    para: "Negocios que solo necesitan responder preguntas frecuentes, sin agendar ni integrar nada todavía.",
    incluye: [
      "Número propio de WhatsApp conectado al negocio",
      "Responde dudas frecuentes con la información de tu negocio",
      "Conversaciones ilimitadas al mes",
      "Entiende qué necesita cada persona y lo registra",
      "Te avisa cuando alguien necesita hablar contigo",
    ],
    destacado: false,
  },
  {
    nombre: "Responde y agenda",
    implementacion: "$450",
    mensualidad: "$220",
    para: "Negocios que pierden clientes por no contestar a tiempo.",
    incluye: [
      "Número propio de WhatsApp conectado al negocio",
      "Todo lo de Básico",
      "Agenda en tu calendario y manda la invitación",
      "Conversaciones ilimitadas al mes",
    ],
    destacado: false,
  },
  {
    nombre: "Integrado",
    implementacion: "$650",
    mensualidad: "$390",
    para: "Negocios con sistemas propios donde el agente tiene que operar.",
    incluye: [
      "Número propio de WhatsApp conectado al negocio",
      "Todo lo de Responde y agenda",
      "Se conecta con tu CRM: consulta y actualiza datos del cliente y del pipeline",
      "Recordatorios y avisos programados a clientes que ya tienes",
    ],
    destacado: true,
  },
];

// Ciclo completo no tiene precio fijo (es a cotización), así que no calza
// con el layout de tarjeta angosta de los tres de arriba — se muestra aparte,
// como una tarjeta ancha, en vez de forzarla al mismo grid.
export const cicloCompleto = {
  nombre: "Ciclo completo",
  para: "Operaciones que necesitan integraciones a medida más allá del CRM.",
  incluye: [
    "Todo lo de Integrado",
    "Integraciones a medida, sin límite de sistemas (facturación, inventario, sistemas propios)",
    "Seguimiento a leads que no respondieron y recuperación de ventas caídas",
    "Prioridad de soporte y ajustes",
  ],
};
