// Pruebas por HTTP de lo que leen los agentes de IA. Levantan el sitio ya
// compilado (npm run build). Para probar producción:
// BASE_URL=https://www.jlbsystems.cl npm test
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { after, before, test } from "node:test";

const PUERTO = 3391;
const base = process.env.BASE_URL ?? `http://localhost:${PUERTO}`;
let servidor;

const pedir = (ruta, accept) =>
  fetch(base + ruta, { headers: { Accept: accept } });
const tipo = (r) => r.headers.get("content-type") ?? "";
const varia = (r) =>
  (r.headers.get("vary") ?? "").toLowerCase().split(/,\s*/).includes("accept");

before(async () => {
  if (process.env.BASE_URL) return;
  servidor = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-p", String(PUERTO)],
    { stdio: "ignore" },
  );
  for (let i = 0; i < 60; i++) {
    if (await fetch(base).then((r) => r.ok, () => false)) return;
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error("El sitio no levantó. ¿Corriste npm run build?");
});
after(() => servidor?.kill());

const rutas = [
  "/",
  "/casos",
  "/casos/dilogic",
  "/soluciones/agentes-whatsapp",
  "/resena",
  "/nosotros",
  "/contacto",
  "/privacidad",
  "/about",
  "/contact",
  "/privacy",
];

for (const ruta of rutas) {
  test(`${ruta} responde Markdown o HTML según Accept`, async () => {
    const md = await pedir(ruta, "text/markdown");
    assert.equal(md.status, 200);
    assert.match(tipo(md), /^text\/markdown/);
    assert.ok(varia(md), "falta Vary: Accept en Markdown");
    assert.match(await md.text(), /^# .+/);

    const html = await pedir(ruta, "text/html");
    assert.equal(html.status, 200);
    assert.match(tipo(html), /^text\/html/);
    // El HTML no lleva Vary: Accept (Vercel y Next fijan esa cabecera en las
    // páginas estáticas), así que no debe quedar guardado en cachés ajenas.
    assert.match(
      html.headers.get("cache-control") ?? "",
      process.env.BASE_URL ? /max-age=0/ : /./,
    );
    assert.match(await html.text(), /<html/);
  });
}

test("404 en Markdown con enlaces útiles, y en HTML para personas", async () => {
  for (const ruta of ["/no-existe", "/casos/no-existe"]) {
    const md = await pedir(ruta, "text/markdown");
    assert.equal(md.status, 404);
    assert.match(tipo(md), /^text\/markdown/);
    assert.match(await md.text(), /llms\.txt/);

    const html = await pedir(ruta, "text/html");
    assert.equal(html.status, 404);
    assert.match(tipo(html), /^text\/html/);
  }
});

test("las páginas del sitemap tienen versión Markdown", async () => {
  const xml = await (await pedir("/sitemap.xml", "*/*")).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)/g)].map((m) => new URL(m[1]));
  assert.ok(urls.length > 5);
  for (const { pathname } of urls) {
    assert.equal((await pedir(pathname, "text/markdown")).status, 200, pathname);
  }
});

test("llms.txt dice cuándo usar el servicio", async () => {
  const r = await pedir("/llms.txt", "text/markdown");
  assert.equal(r.status, 200);
  assert.match(tipo(r), /^text\/plain/);
  const texto = await r.text();
  assert.match(texto, /^# JLB Systems\n\n> /);
  assert.match(texto, /when to use this/);
});

test("la portada incluye JSON-LD válido y URL canónica", async () => {
  const html = await (await pedir("/", "text/html")).text();
  const datos = [
    ...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs),
  ].map((m) => JSON.parse(m[1]));
  const org = datos.find((d) => d["@type"] === "Organization");
  assert.equal(org.name, "JLB Systems");
  assert.ok(org.url && org.description);
  assert.equal(org.address["@type"], "PostalAddress");
  assert.ok(org.address.streetAddress && org.address.addressLocality);
  const contacto = await (await pedir("/contacto", "text/html")).text();
  assert.ok(contacto.includes(org.address.streetAddress));
  assert.ok(org.email && org.telephone && org.contactPoint.contactType);
  assert.ok(org.knowsAbout.length > 0);
  const nosotros = await (await pedir("/nosotros", "text/html")).text();
  for (const perfil of [...org.sameAs, ...org.founder.sameAs]) {
    assert.ok(nosotros.includes(`href="${perfil}"`), `falta ${perfil}`);
  }
  assert.ok(datos.some((d) => d["@type"] === "WebSite"));
  assert.match(html, /rel="canonical" href="https:\/\/www\.jlbsystems\.cl\/?"/);
});

test("Nosotros, Contacto y Privacidad tienen contenido y URL canónica", async () => {
  const pares = [
    ["/about", "/nosotros"],
    ["/contact", "/contacto"],
    ["/privacy", "/privacidad"],
  ];
  const portada = await (await pedir("/", "text/html")).text();
  for (const [alias, ruta] of pares) {
    assert.ok(portada.includes(`href="${ruta}"`), `falta el enlace a ${ruta}`);
    const html = await (await pedir(alias, "text/html")).text();
    const texto = html
      .match(/<main.*?<\/main>/s)[0]
      .replace(/<script.*?<\/script>/gs, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ");
    assert.ok(texto.length > 500, `${alias}: ${texto.length} caracteres`);
    assert.ok(html.includes(`href="https://www.jlbsystems.cl${ruta}"`));
  }
});
