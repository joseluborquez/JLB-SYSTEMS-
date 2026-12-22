import { config } from "@/lib/config";

// Páginas Nosotros, Contacto y Privacidad. La versión HTML
// (components/PaginaInstitucional.tsx) y la Markdown salen de acá.

export interface Enlace {
  texto: string;
  href: string;
}

export interface PaginaInstitucional {
  /** Ruta canónica, en español. */
  ruta: string;
  /** Ruta en inglés que buscan los agentes; muestra la misma página. */
  alias: string;
  nombre: string;
  titulo: string;
  descripcion: string;
  secciones: {
    titulo: string;
    parrafos?: string[];
    puntos?: string[];
    enlaces?: Enlace[];
  }[];
}

const agendar = { texto: config.ctaAgenda, href: config.calendario };
const whatsapp = { texto: "Escribir por WhatsApp", href: config.whatsapp };
const correo = { texto: config.email, href: `mailto:${config.email}` };

export const nosotros: PaginaInstitucional = {
  ruta: "/nosotros",
  alias: "/about",
  nombre: "Nosotros",
  titulo: "Quiénes somos",
  descripcion:
    "JLB Systems implementa IA en empresas: revisamos cómo trabaja tu equipo, construimos lo que conviene y los dejamos capacitados para usarlo.",
  secciones: [
    {
      titulo: "Qué hacemos",
      parrafos: [
        "Ayudamos a negocios que ya operan y tienen procesos manuales, datos repartidos en varias herramientas o consultas que no alcanzan a responder.",
        "Hacemos auditorías de procesos, agentes de WhatsApp con IA, integraciones entre sistemas, plataformas a medida, campañas en Meta Ads y capacitación para que el equipo use la IA en sus propias tareas.",
      ],
    },
    {
      titulo: "Cómo pensamos",
      puntos: [
        "Primero entendemos el trabajo, conversando con quienes lo hacen. Después construimos.",
        "Decimos también dónde no conviene aplicar IA o automatizar.",
        "Mostramos una demo antes de construir y entregamos por etapas.",
        "La hoja de ruta es tuya y los accesos quedan a tu nombre.",
      ],
    },
    {
      titulo: "Quién está detrás",
      parrafos: [
        `${config.persona} fundó JLB Systems y está certificado como AI Operations Expert. La empresa opera como ${config.empresa}.`,
      ],
      enlaces: [
        { texto: "Ver casos y reseñas", href: "/casos" },
        { texto: "Contacto", href: "/contacto" },
        ...config.redes,
        { texto: "LinkedIn", href: config.linkedin },
      ],
    },
  ],
};

export const contacto: PaginaInstitucional = {
  ruta: "/contacto",
  alias: "/contact",
  nombre: "Contacto",
  titulo: "Conversemos",
  descripcion:
    "Agenda una conversación de 30 minutos con JLB Systems, escríbenos por WhatsApp o mándanos un correo.",
  secciones: [
    {
      titulo: "Agenda una conversación",
      parrafos: [
        "Es la mejor forma de empezar. Dura 30 minutos: nos cuentas cómo trabaja tu equipo, vemos si podemos ayudarte y definimos por dónde partir.",
      ],
      enlaces: [agendar],
    },
    {
      titulo: "Escríbenos",
      parrafos: [
        `Por WhatsApp al +${config.numero} o por correo. En WhatsApp puede responderte primero un agente de IA, como los que construimos para nuestros clientes.`,
      ],
      enlaces: [whatsapp, correo],
    },
    {
      titulo: "Dirección comercial",
      parrafos: [
        `${config.empresa}. ${config.direccion.calle}, ${config.direccion.comuna}, Región de ${config.direccion.region}, Chile.`,
      ],
    },
    {
      titulo: "Qué conviene contarnos",
      puntos: [
        "A qué se dedica tu negocio y cuántas personas trabajan en él.",
        "Qué tarea les quita más tiempo o dónde se pierden datos o ventas.",
        "Qué herramientas usan hoy: planillas, sistema de gestión, WhatsApp u otras.",
      ],
      parrafos: [
        "No envíes contraseñas ni datos de tus clientes en el primer mensaje.",
      ],
    },
    {
      titulo: "Tus datos personales",
      parrafos: [
        "Para pedir una copia, una corrección o que borremos tus datos, escríbenos al mismo correo.",
      ],
      enlaces: [{ texto: "Ver la política de privacidad", href: "/privacidad" }],
    },
  ],
};

// Describe lo que el sitio hace HOY. Si se agrega un formulario, un píxel de
// publicidad u otro proveedor, hay que actualizarla.
export const privacidad: PaginaInstitucional = {
  ruta: "/privacidad",
  alias: "/privacy",
  nombre: "Privacidad",
  titulo: "Política de privacidad",
  descripcion:
    "Qué datos recibe JLB Systems a través de este sitio, para qué los usa y cómo pedir que los borremos. Actualizada el 22 de diciembre de 2026.",
  secciones: [
    {
      titulo: "Responsable",
      parrafos: [
        `${config.empresa} es responsable de los datos que recibe por este sitio. Para cualquier consulta, escribe a ${config.email}.`,
      ],
    },
    {
      titulo: "Qué datos recibimos",
      puntos: [
        "Al visitar el sitio: estadísticas de uso y de velocidad, como páginas vistas, país y tipo de dispositivo. No usamos cookies de publicidad.",
        "Al cambiar entre tema claro y oscuro: tu preferencia, que se guarda solo en tu navegador.",
        "Al agendar, escribirnos por WhatsApp o por correo: tu nombre, tus datos de contacto y lo que nos cuentes.",
        "Al dejar una reseña: nombre, cargo, puntuación, texto y, si los agregas, foto, video y correo. El correo no se publica; lo demás aparece en el sitio solo si aprobamos la reseña.",
      ],
    },
    {
      titulo: "Para qué los usamos",
      parrafos: [
        "Para responderte, coordinar la conversación, preparar una propuesta, publicar las reseñas aprobadas y mejorar el sitio. No vendemos tus datos.",
      ],
    },
    {
      titulo: "Quién los procesa",
      parrafos: [
        "Usamos proveedores que pueden procesar datos fuera de Chile:",
      ],
      puntos: [
        "Vercel: alojamiento y estadísticas del sitio.",
        "Supabase y Cloudinary: reseñas, fotos y videos.",
        "Google: agenda y correo.",
        "Meta (WhatsApp) y los servicios que operan nuestro agente de IA: mensajes de WhatsApp.",
      ],
    },
    {
      titulo: "Cuánto tiempo los guardamos",
      parrafos: [
        "Mientras los necesitemos para atenderte o para cumplir obligaciones legales. Las reseñas siguen publicadas hasta que pidas retirarlas.",
      ],
    },
    {
      titulo: "Tus derechos",
      parrafos: [
        `Puedes pedir acceso a tus datos, corregirlos, borrarlos, llevártelos u oponerte a su uso, según la ley chilena de protección de datos personales. Escribe a ${config.email}; podemos pedirte que confirmes tu identidad.`,
      ],
      enlaces: [correo],
    },
  ],
};

export const paginasInstitucionales = [nosotros, contacto, privacidad];
