import Link from "next/link";
import { config } from "@/lib/config";
import { modulos } from "@/lib/modulos";
import { btnSecondary, container, heading, section } from "@/lib/ui";

export default function SolucionesInicio() {
  return (
    <section id="soluciones" className={section}>
      <div className={container}>
        <h2 className={`${heading} max-w-3xl`}>
          Cómo te ayudamos,{" "}
          <span className="text-muted">según lo que te pasa.</span>
        </h2>

        <ul className="mt-12 divide-y divide-border border-y border-border">
          {modulos.map((modulo) => (
            <li
              key={modulo.id}
              className="grid gap-3 py-7 md:grid-cols-2 md:gap-12"
            >
              <p className="text-base leading-relaxed text-muted">
                &ldquo;{modulo.dolor}&rdquo;
              </p>
              <div>
                <h3 className="text-lg font-medium tracking-[-0.01em] text-fg">
                  {modulo.nombre}
                </h3>
                <p className="mt-1 text-base leading-relaxed text-muted">
                  {modulo.resumen}
                </p>
                {modulo.href ? (
                  <Link
                    href={modulo.href}
                    className={`${btnSecondary} mt-5`}
                  >
                    Ver demo y planes
                  </Link>
                ) : null}
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <p className="text-base text-muted">¿Ya sabes qué necesitas?</p>
          <a
            href={config.calendario}
            target="_blank"
            rel="noopener noreferrer"
            className={btnSecondary}
          >
            Partir directo, sin auditoría
          </a>
        </div>
      </div>
    </section>
  );
}
