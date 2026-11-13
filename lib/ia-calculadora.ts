// Estimador de costo de IA por modelo — para que el cliente vea un número
// aproximado ANTES de elegir, no una sorpresa en la boleta.
//
// Precios oficiales verificados el 12/11/2026 (fuente: páginas de pricing de
// Anthropic, Google AI Studio y OpenAI, no agregadores de terceros). Por
// proveedor hay un modelo económico (el más barato que Kapso ofrece directo)
// y uno medio (list_provider_models, 12/11/2026). Kapso cobra el precio del
// proveedor sin recargo, desde un saldo de créditos de IA aparte.
// Si un proveedor cambia precios, actualizar acá y en ningún otro lado: este
// archivo es la única fuente de verdad para el cálculo.
//
// MODELO DE TOKENS (supuestos, no medidos por proveedor):
//
// Lo único medido de verdad es Claude (Haiku 4.5, el modelo anterior; no se
// ha vuelto a medir con Haiku 5.5, que razona y podría generar más tokens de
// salida): 13.400 tokens de contexto cacheado
// (prompt + schemas de tools) y ~1,8 llamadas al modelo por cada respuesta
// que manda el agente, porque cada tool que invoca es un viaje aparte.
// Eso viene de COSTOS.md del CRM (medido el 17/08 con 240 llamadas reales).
//
// Para comparar los tres proveedores con el mismo criterio, se aplican esos
// mismos 13.400 tokens de contexto a los tres, más dos supuestos calibrados
// para que el costo de Claude reproduzca el número medido ($0,124 por
// conversación de 10 respuestas): 500 tokens nuevos de input y 800 de output
// por llamada. No son datos reales de OpenAI ni de Gemini — son la misma
// "forma" de conversación aplicada a cada tabla de precios. Sirve para
// comparar el orden de magnitud entre modelos, no como factura exacta.
const TOKENS_CONTEXTO_CACHEADO = 13_400;
const TOKENS_INPUT_NUEVO_POR_LLAMADA = 500;
const TOKENS_OUTPUT_POR_LLAMADA = 800;
const LLAMADAS_POR_RESPUESTA = 1.8;

export const RESPUESTAS_POR_CONVERSACION_DEFAULT = 10;

export type ProveedorId = "anthropic" | "openai" | "google";

export interface ModeloIA {
  proveedor: ProveedorId;
  proveedorNombre: string;
  modelo: string; // id exacto del modelo, para que quede trazable
  modeloNombre: string; // nombre para mostrar
  /** Económico = el más barato de cada proveedor en Kapso; Medio = el
   *  escalón intermedio (más capaz, más caro). */
  nivel: "Económico" | "Medio";
  /** Logo oficial del proveedor, en /public/logos. Fuente: Simple Icons
   *  (Anthropic, Google Gemini) y Wikimedia Commons (OpenAI, no está en
   *  Simple Icons — su ícono fue retirado de ese proyecto). */
  logo: string;
  /** Costo por millón de tokens, en USD. */
  precios: {
    input: number;
    /** Solo Anthropic cobra un premio por escribir la caché la primera vez.
     *  OpenAI y Gemini cachean automático a precio de input normal. */
    cacheWrite?: number;
    cacheRead: number;
    output: number;
    /** Solo Gemini: cobro de almacenamiento de caché, por hora. */
    storagePorHora?: number;
  };
}

export const MODELOS: ModeloIA[] = [
  {
    proveedor: "anthropic",
    proveedorNombre: "Anthropic",
    modelo: "claude-haiku-5-5",
    modeloNombre: "Claude Haiku 5.5",
    nivel: "Económico",
    logo: "/logos/anthropic.svg",
    // Precios para prompts de hasta 100.000 tokens; el contexto del agente
    // (~13.400 tokens) queda muy por debajo.
    precios: { input: 0.1, cacheWrite: 0.125, cacheRead: 0.01, output: 0.5 },
  },
  {
    proveedor: "google",
    proveedorNombre: "Google",
    modelo: "gemini-2.5-flash",
    modeloNombre: "Gemini 2.5 Flash",
    nivel: "Económico",
    logo: "/logos/google-gemini.svg",
    precios: { input: 0.3, cacheRead: 0.03, output: 2.5, storagePorHora: 1.0 },
  },
  {
    proveedor: "openai",
    proveedorNombre: "OpenAI",
    modelo: "gpt-5.6-luna",
    modeloNombre: "GPT-5.6 Luna",
    nivel: "Económico",
    logo: "/logos/openai.svg",
    precios: { input: 0.2, cacheRead: 0.02, output: 1.2 },
  },
  {
    proveedor: "anthropic",
    proveedorNombre: "Anthropic",
    modelo: "claude-sonnet-5-5",
    modeloNombre: "Claude Sonnet 5.5",
    nivel: "Medio",
    logo: "/logos/anthropic.svg",
    precios: { input: 2.0, cacheWrite: 2.5, cacheRead: 0.1, output: 10.0 },
  },
  {
    proveedor: "google",
    proveedorNombre: "Google",
    // Kapso lo ofrece vía OpenRouter (google/gemini-3.8-flash), no directo.
    // Precio de lista desde el 01/01/2027: hasta el 31/12/2026 Google lo
    // tiene en promoción a la mitad ($0,75 / $3,75). Se usa el precio
    // definitivo para que la calculadora no quede corta en dos meses.
    modelo: "gemini-3.8-flash",
    modeloNombre: "Gemini 3.8 Flash",
    nivel: "Medio",
    logo: "/logos/google-gemini.svg",
    precios: { input: 1.5, cacheRead: 0.15, output: 7.5, storagePorHora: 1.0 },
  },
  {
    proveedor: "openai",
    proveedorNombre: "OpenAI",
    modelo: "gpt-5.6-terra",
    modeloNombre: "GPT-5.6 Terra",
    nivel: "Medio",
    logo: "/logos/openai.svg",
    precios: { input: 2.0, cacheRead: 0.2, output: 12.0 },
  },
];

/** Duración promedio asumida de una conversación activa, para el cobro de
 * almacenamiento de caché de Gemini (es el único proveedor de los tres que
 * cobra por eso). Ajustable si se mide un dato real. */
const DURACION_CONVERSACION_HORAS = 0.25; // 15 minutos

function costoPorConversacion(modelo: ModeloIA, respuestas: number): number {
  const { precios } = modelo;
  const llamadasTotales = respuestas * LLAMADAS_POR_RESPUESTA;
  const llamadasSubsecuentes = Math.max(llamadasTotales - 1, 0);

  const precioEscrituraCache = precios.cacheWrite ?? precios.input;

  // Primera llamada: crea la caché. En Anthropic paga el premio de
  // escritura; en OpenAI/Gemini se cobra a precio de input normal porque no
  // existe ese concepto.
  const costoPrimeraLlamada =
    (TOKENS_CONTEXTO_CACHEADO * precioEscrituraCache) / 1_000_000 +
    (TOKENS_OUTPUT_POR_LLAMADA * precios.output) / 1_000_000;

  const costoLlamadaSubsecuente =
    (TOKENS_CONTEXTO_CACHEADO * precios.cacheRead) / 1_000_000 +
    (TOKENS_INPUT_NUEVO_POR_LLAMADA * precios.input) / 1_000_000 +
    (TOKENS_OUTPUT_POR_LLAMADA * precios.output) / 1_000_000;

  const costoStorage = precios.storagePorHora
    ? (TOKENS_CONTEXTO_CACHEADO * precios.storagePorHora * DURACION_CONVERSACION_HORAS) /
      1_000_000
    : 0;

  return (
    costoPrimeraLlamada + llamadasSubsecuentes * costoLlamadaSubsecuente + costoStorage
  );
}

/** Estimación de costo de IA mensual, en USD, para mostrar en la calculadora. */
export function estimarCostoMensual(
  modelo: ModeloIA,
  conversacionesMes: number,
  respuestasPorConversacion: number = RESPUESTAS_POR_CONVERSACION_DEFAULT,
): number {
  if (conversacionesMes <= 0) return 0;
  return conversacionesMes * costoPorConversacion(modelo, respuestasPorConversacion);
}
