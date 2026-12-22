// Decide si una petición prefiere Markdown antes que HTML según su cabecera
// Accept (con pesos q). Los navegadores nunca nombran text/markdown, así que
// solo cuenta si viene escrito; en empate gana Markdown.
export function prefiereMarkdown(accept: string | null): boolean {
  if (!accept) return false;
  const pesos = new Map<string, number>();
  for (const parte of accept.toLowerCase().split(",")) {
    const [tipo, ...parametros] = parte.split(";").map((p) => p.trim());
    const q = parametros.find((p) => p.startsWith("q="));
    const peso = q ? Number(q.slice(2)) : 1;
    pesos.set(tipo, Number.isFinite(peso) ? peso : 0);
  }
  const markdown = pesos.get("text/markdown") ?? 0;
  const html =
    pesos.get("text/html") ?? pesos.get("text/*") ?? pesos.get("*/*") ?? 0;
  return markdown > 0 && markdown >= html;
}
