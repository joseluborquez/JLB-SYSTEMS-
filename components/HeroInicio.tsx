import BotonAgenda from "@/components/BotonAgenda";
import DibujoHero from "@/components/DibujoHero";
import Reticula from "@/components/Reticula";
import { hero } from "@/lib/portada";
import { btnSecondary, container } from "@/lib/ui";

export default function HeroInicio() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      <Reticula />

      <div
        className={`${container} relative grid items-center gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-10`}
      >
        <div>
          <h1 className="text-[clamp(1.9rem,4.2vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.04em] text-balance text-fg">
            {hero.titulo}{" "}
            <span className="text-muted">
              {hero.tituloSecundario}
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {hero.descripcion}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <BotonAgenda />
            <a href="#auditoria" className={btnSecondary}>
              Ver una auditoría real
            </a>
          </div>
        </div>

        <DibujoHero />
      </div>
    </section>
  );
}
