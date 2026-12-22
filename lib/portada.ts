// Contenido de la portada. Sin precios: el valor de la auditoría se define en
// la conversación de 30 minutos.

export const hero = {
  titulo: "Pon la IA a trabajar en tu empresa,",
  tituloSecundario: "en los procesos donde de verdad sirve.",
  descripcion:
    "Revisamos cómo trabaja tu equipo, implementamos la IA donde conviene y los dejamos capacitados para usarla.",
};

export const pasosTrabajo = [
  {
    titulo: "Entrevistamos",
    texto:
      "Conversamos con quienes hacen el trabajo, área por área, y registramos cómo se hace hoy.",
  },
  {
    titulo: "Priorizamos",
    texto:
      "Recibes una hoja de ruta: qué mejorar primero, qué después y qué dejar como está.",
  },
  {
    titulo: "Mostramos una demo",
    texto:
      "Tu equipo ve cómo quedaría su trabajo antes de que empecemos a construir.",
  },
  {
    titulo: "Construimos por etapas",
    texto:
      "Cada etapa se entrega funcionando, con tu equipo capacitado y los accesos a tu nombre.",
  },
];

// Auditoría real y anónima: solo datos generales. Es una auditoría, no una
// implementación: no agregar resultados hasta que estén medidos.
export const auditoriaReal = {
  resumen:
    "Una empresa de servicios acuícolas del sur de Chile nos buscó para capacitarse en IA. Partimos por revisar cómo trabajaba: salieron 21 mejoras, y 15 las pidió su propio equipo.",
  noAutomatizar:
    "La atención a los trabajadores y la comunicación con los equipos en terreno: dependen del trato entre personas.",
  cifras: [
    { valor: "7", texto: "áreas revisadas" },
    { valor: "10", texto: "entrevistas" },
    { valor: "59", texto: "procesos registrados" },
    { valor: "21", texto: "mejoras priorizadas" },
  ],
  impactoMaximo: 30,
  esfuerzoMaximo: 5,
  extracto: [
    {
      nombre: "Avisos antes de que venza un documento",
      impacto: 26,
      esfuerzo: 2,
      decision: "Automatizar",
    },
    {
      nombre: "Un solo calendario para todo el personal",
      impacto: 24,
      esfuerzo: 2,
      decision: "Llevar a un sistema",
    },
    {
      nombre: "Lectura de facturas, con revisión de una persona",
      impacto: 25,
      esfuerzo: 4,
      decision: "Usar IA",
    },
  ],
};

export const resultados = [
  {
    id: "dilogic",
    nombre: "Dilogic",
    antes: "35 horas",
    despues: "4 horas",
    detalle: "en cada ciclo de despachos",
    cita: "Tengo tiempo para darle atención a todos los demás procesos, todo más ordenado y estructurado.",
    autor: "Hugo, administrador",
  },
  {
    id: "raulspeed",
    nombre: "RaulSpeed",
    antes: "5–10 minutos",
    despues: "segundos",
    detalle: "en cada cotización",
    cita: "Tenemos más tiempo para dedicar a otras mejoras de la empresa.",
    autor: "Elvis Martínez, gerente de operaciones",
  },
  {
    id: "sublinovena",
    nombre: "Sublinovena",
    antes: "catálogo en PDF",
    despues: "web propia",
    detalle: "que su equipo modifica por su cuenta",
    cita: "…ayuda a los clientes a buscar de forma rápida el producto que necesitan.",
    autor: "Fernando Tabie, director ejecutivo",
  },
];

export const preguntas = [
  {
    pregunta: "¿Cuánto cuesta?",
    respuesta:
      "Depende de las áreas, personas y sistemas que tenga tu negocio. Lo definimos en una conversación de 30 minutos, antes de empezar.",
  },
  {
    pregunta: "¿Cuánto dura?",
    respuesta:
      "Depende de cuántas áreas revisemos. Primero va la auditoría y después construimos por etapas: cada una queda en uso antes de abrir la siguiente. En la conversación de 30 minutos te damos los plazos para tu caso.",
  },
  {
    pregunta: "¿Qué necesito aportar?",
    respuesta:
      "Tiempo de las personas que hacen el trabajo, ejemplos de las planillas y documentos que usan, y alguien de contacto. No necesitas un equipo técnico.",
  },
  {
    pregunta: "¿Tengo que implementar con ustedes?",
    respuesta:
      "No. La hoja de ruta es tuya desde la entrega y puedes ejecutarla con otro proveedor.",
  },
  {
    pregunta: "¿Tengo que cambiar los sistemas que ya uso?",
    respuesta:
      "No necesariamente. Primero vemos si se pueden conectar entre sí. Solo proponemos construir algo nuevo donde lo que tienes no alcanza.",
  },
];
