import Link from "next/link";
import { resultados } from "@/lib/portada";
import { btnSecondary, card, container, heading, section } from "@/lib/ui";

export default function ResultadosInicio() {
  return (
    <section id="casos" className={section}>
      <div className={container}>
        <h2 className={`${heading} max-w-3xl`}>
          Casos reales,{" "}
          <span className="text-muted">con su antes y su después.</span>
        </h2>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {resultados.map((r) => (
            <article
              key={r.id}
              className={`${card} flex flex-col bg-surface p-6 sm:p-8`}
            >
              <h3 className="text-base text-muted">{r.nombre}</h3>
              <p className="mt-4 text-2xl font-medium leading-tight tracking-[-0.03em]">
                <span className="block text-muted">De {r.antes}</span>
                <span className="block text-fg">a {r.despues}</span>
              </p>
              <p className="mt-2 text-base text-muted">{r.detalle}</p>
              <blockquote className="mt-6 flex-1 border-t border-border pt-6">
                <p className="text-base leading-relaxed text-fg">
                  &ldquo;{r.cita}&rdquo;
                </p>
                <footer className="mt-3 text-sm text-muted">{r.autor}</footer>
              </blockquote>
              <Link
                href={`/casos/${r.id}?desde=inicio`}
                className={`${btnSecondary} mt-6 self-start`}
              >
                Ver el caso de {r.nombre}
              </Link>
            </article>
          ))}
        </div>

        <Link href="/casos" className={`${btnSecondary} mt-8`}>
          Ver todos los casos y reseñas
        </Link>
      </div>
    </section>
  );
}
