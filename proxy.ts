import { NextResponse, type NextRequest } from "next/server";
import { markdownDe, markdownNoEncontrado } from "@/lib/markdown";
import { prefiereMarkdown } from "@/lib/negociacion";

// Agentes de IA: la misma URL responde Markdown si lo piden con
// Accept: text/markdown. El matcher exige esa cabecera, así que las visitas
// normales no pasan por acá.
export function proxy(request: NextRequest) {
  const lectura = request.method === "GET" || request.method === "HEAD";
  if (!lectura || !prefiereMarkdown(request.headers.get("accept"))) {
    return NextResponse.next();
  }

  const contenido = markdownDe(request.nextUrl.pathname);
  return new NextResponse(contenido ?? markdownNoEncontrado(), {
    status: contenido ? 200 : 404,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}

export const config = {
  matcher: [
    {
      // Todo menos los archivos (con extensión) y las rutas internas.
      source: "/((?!_next/|_vercel/|.*\\.[^/]+$).*)",
      has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }],
    },
  ],
};
