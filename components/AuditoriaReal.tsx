import { auditoriaReal } from "@/lib/portada";
import { card, container, heading, section } from "@/lib/ui";

function Barra({
  etiqueta,
  valor,
  maximo,
}: {
  etiqueta: string;
  valor: number;
  maximo: number;
}) {
  return (
    <div>
      <p className="flex justify-between gap-3 text-sm text-muted">
        <span>{etiqueta}</span>
        <span className="tabular-nums">
          {valor} de {maximo}
        </span>
      </p>
      <div aria-hidden="true" className="mt-1.5 h-1.5 rounded-full bg-border">
        <div
          className="h-full rounded-full bg-fg"
          style={{ width: `${(valor / maximo) * 100}%` }}
        />
      </div>
    </div>
  );
}

export default function AuditoriaReal() {
  const { cifras, extracto, impactoMaximo, esfuerzoMaximo } = auditoriaReal;

  return (
    <section id="auditoria" className={section}>
      <div className={container}>
        <h2 className={`${heading} max-w-3xl`}>
          Así se ve una auditoría real.
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
          Una empresa de servicios acuícolas del sur de Chile nos buscó para
          capacitarse en IA. Partimos por revisar cómo trabajaba: salieron 21
          mejoras, y 15 las pidió su propio equipo.
        </p>

        <dl className="mt-12 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {cifras.map((c) => (
            <div key={c.texto} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-base text-muted">{c.texto}</dt>
              <dd className="text-5xl font-medium tracking-[-0.04em] text-fg">
                {c.valor}
              </dd>
            </div>
          ))}
        </dl>

        <div className={`${card} mt-12 bg-surface`}>
          <h3 className="px-6 pt-6 text-lg font-medium tracking-[-0.01em] text-fg sm:px-8 sm:pt-8">
            Un extracto de lo que recibieron
          </h3>
          <ul className="mt-2 divide-y divide-border px-6 sm:px-8">
            {extracto.map((fila) => (
              <li
                key={fila.nombre}
                className="grid grid-cols-2 gap-x-6 gap-y-4 py-6 md:grid-cols-[minmax(0,1.5fr)_1fr_1fr] md:items-center md:gap-8"
              >
                <div className="col-span-2 md:col-span-1">
                  <p className="text-base text-fg">{fila.nombre}</p>
                  <p className="mt-1 text-sm text-muted">{fila.decision}</p>
                </div>
                <Barra
                  etiqueta="Impacto"
                  valor={fila.impacto}
                  maximo={impactoMaximo}
                />
                <Barra
                  etiqueta="Esfuerzo"
                  valor={fila.esfuerzo}
                  maximo={esfuerzoMaximo}
                />
              </li>
            ))}
          </ul>
          <div className="border-t border-border px-6 py-6 sm:px-8">
            <p className="text-base text-fg">
              Y dos procesos que recomendamos no automatizar
            </p>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">
              La atención a los trabajadores y la comunicación con los equipos
              en terreno: dependen del trato entre personas.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
