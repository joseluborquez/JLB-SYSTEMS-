import Link from "next/link";
import EncabezadoPagina from "@/components/EncabezadoPagina";
import type {
  Enlace,
  PaginaInstitucional as Datos,
} from "@/lib/institucional";
import { btnSecondary, container, section } from "@/lib/ui";

function Boton({ texto, href }: Enlace) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={btnSecondary}>
        {texto}
      </Link>
    );
  }
  const externo = href.startsWith("http");
  return (
    <a
      href={href}
      target={externo ? "_blank" : undefined}
      rel={externo ? "noopener noreferrer" : undefined}
      className={btnSecondary}
    >
      {texto}
    </a>
  );
}

/** Plantilla de Nosotros, Contacto y Privacidad. */
export default function PaginaInstitucional({ pagina }: { pagina: Datos }) {
  return (
    <>
      <EncabezadoPagina titulo={pagina.titulo} descripcion={pagina.descripcion} />
      <div className={section}>
        <div className={`${container} space-y-14`}>
          {pagina.secciones.map((s) => (
            <section
              key={s.titulo}
              className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12"
            >
              <h2 className="text-xl font-medium tracking-[-0.01em] text-fg">
                {s.titulo}
              </h2>
              <div className="max-w-2xl space-y-4 text-base leading-relaxed text-muted">
                {s.parrafos?.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {s.puntos ? (
                  <ul className="list-disc space-y-2 pl-5">
                    {s.puntos.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                ) : null}
                {s.enlaces ? (
                  <div className="flex flex-wrap gap-3 pt-2">
                    {s.enlaces.map((e) => (
                      <Boton key={e.href} {...e} />
                    ))}
                  </div>
                ) : null}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
