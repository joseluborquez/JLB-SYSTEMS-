// Dibujo de la portada: la IA hace la parte repetitiva y una persona decide.
// Ejemplo ilustrativo, no es de un cliente.
const datos = [
  { campo: "Proveedor", valor: "Ferretería Sur" },
  { campo: "Total", valor: "$184.500" },
  { campo: "Vence", valor: "30 de enero" },
];

function Flecha() {
  return (
    <svg
      viewBox="0 0 16 32"
      className="mx-auto my-2 h-8 w-4 text-muted"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8 2v27M3 24l5 5 5-5" />
    </svg>
  );
}

export default function DibujoHero() {
  return (
    <div
      role="img"
      aria-label="Ejemplo: llega una factura por correo, la IA lee sus datos y una persona del equipo la aprueba."
      className="w-full max-w-sm lg:ml-auto"
    >
      <div className="-rotate-1 rounded-lg border border-dashed border-border-hi bg-surface px-5 py-4">
        <p className="text-sm text-muted">Llega por correo</p>
        <p className="mt-1 text-base text-fg">Factura 1042.pdf</p>
      </div>

      <Flecha />

      <div className="rounded-xl border border-border-hi bg-surface p-5">
        <p className="text-sm text-muted">La IA la lee y la ordena</p>
        <div className="mt-3 space-y-2">
          {datos.map((d) => (
            <p key={d.campo} className="flex justify-between gap-4 text-base">
              <span className="text-muted">{d.campo}</span>
              <span className="text-fg">{d.valor}</span>
            </p>
          ))}
        </div>
      </div>

      <Flecha />

      <div className="rounded-xl bg-accent p-5 text-accent-fg">
        <p className="text-sm opacity-75">Tu equipo decide</p>
        <p className="mt-1 text-lg font-medium tracking-[-0.01em]">
          Revisada y aprobada
        </p>
      </div>
    </div>
  );
}
