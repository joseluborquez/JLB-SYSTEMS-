// Estimador de costo de mensajes de Meta (WhatsApp) — igual espíritu que
// ia-calculadora.ts: un número aproximado antes de la llamada de venta, no
// una boleta exacta.
//
// Tarifas para Chile confirmadas por el usuario el 26/08/2026 (coinciden con
// una de las fuentes de terceros cruzadas en esa fecha, no con la calculadora
// oficial de Meta — esa vive detrás de un selector con JavaScript que no se
// pudo leer de forma automática). Si Meta las cambia, actualizar acá.
//
// Importante: Meta cobra por MENSAJE desde el 1 de julio de 2025, no por
// conversación de 24h como antes. Las respuestas libres del agente (categoría
// "service") se cobran desde el 01/10/2026, a la misma tarifa que
// utility/authentication — ver COSTOS.md. Estas tarifas vienen de fuentes de
// terceros (proveedores BSP); confirmar contra la tarifa oficial de Meta.
// Fuente de la franquicia y del recargo: documentación de Kapso, consultada
// el 12/11/2026 (docs/whatsapp/pricing-faq y platform/tech-providers/billing).
//
// Excepción no modelada: conversaciones que arrancan desde un anuncio
// Click-to-WhatsApp entran gratis (visto en datos reales de Kapso: el
// primer mensaje trae `pricing.type = "free_entry_point"`,
// `billable: false`). No se sabe la duración exacta de esa ventana gratis,
// así que esta calculadora no la resta del total — el número que muestra es
// un techo, no lo que pagaría de verdad un cliente cuyos leads vienen
// mayormente de ads.
export const TARIFAS_META_CHILE_USD = {
  marketing: 0.0889,
  utility: 0.02,
  authentication: 0.02,
  /** Respuestas libres del agente dentro de la ventana de 24h. */
  service: 0.02,
} as const;

/** Meta regala 1.000 mensajes de servicio entregados por número de negocio al
 *  mes, sin acumulación (documentación de Kapso, "Pricing"). Aplica a las
 *  respuestas del agente, no a las plantillas (recordatorios). La calculadora
 *  asume UN número por cliente. Meta decide después de la entrega cuáles
 *  mensajes caen dentro del beneficio, así que es una estimación. */
export const FRANQUICIA_SERVICE_GRATIS = 1000;

/** Recargo de la plataforma de pago (Kapso): 5% de margen cambiario cuando la
 *  cuenta de WhatsApp factura en una moneda distinta de USD, o 5% de
 *  facturación gestionada. Se aplica a todo el gasto de Meta. Se incluye por
 *  prudencia mientras no se confirme en qué moneda factura la cuenta; si
 *  factura en USD directo, poner 0. */
export const RECARGO_PLATAFORMA = 0.05;

export interface EstimacionMeta {
  respuestas: number;
  recordatorios: number;
  respuestasGratis: number;
  costoRespuestas: number;
  costoRecordatorios: number;
  recargo: number;
  total: number;
}

export function estimarCostoMeta(
  conversacionesMes: number,
  respuestasPorConversacion: number,
  recordatoriosMes: number,
  categoriaRecordatorio: "utility" | "marketing",
): EstimacionMeta {
  const respuestas = Math.max(conversacionesMes, 0) * Math.max(respuestasPorConversacion, 0);
  const recordatorios = Math.max(recordatoriosMes, 0);

  const respuestasGratis = Math.min(respuestas, FRANQUICIA_SERVICE_GRATIS);
  const costoRespuestas =
    (respuestas - respuestasGratis) * TARIFAS_META_CHILE_USD.service;
  const costoRecordatorios = recordatorios * TARIFAS_META_CHILE_USD[categoriaRecordatorio];
  const subtotal = costoRespuestas + costoRecordatorios;
  const recargo = subtotal * RECARGO_PLATAFORMA;

  return {
    respuestas,
    recordatorios,
    respuestasGratis,
    costoRespuestas,
    costoRecordatorios,
    recargo,
    total: subtotal + recargo,
  };
}
