import { pasosTrabajo } from "@/lib/portada";
import { container, heading, section } from "@/lib/ui";

export default function ComoTrabajamos() {
  return (
    <section id="como-funciona" className={section}>
      <div className={container}>
        <h2 className={`${heading} max-w-2xl`}>
          Primero entendemos.{" "}
          <span className="text-muted">Después construimos.</span>
        </h2>

        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {pasosTrabajo.map((paso, i) => (
            <li key={paso.titulo} className="border-t border-fg pt-5">
              <span className="text-sm text-muted">{i + 1}</span>
              <h3 className="mt-2 text-lg font-medium tracking-[-0.01em] text-fg">
                {paso.titulo}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-muted">
                {paso.texto}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
