// Pré-renderização: coloca o conteúdo completo da página no HTML do build (dist/index.html),
// para robôs de busca e de IA que não executam JavaScript. O visual no navegador não muda:
// o React assume o lugar desse HTML assim que o JavaScript carrega.
import { readFile, writeFile, rm } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";

const raiz = path.resolve(import.meta.dirname, "..");
const ssrDir = path.join(raiz, "dist-ssr");
const entrada = path.join(ssrDir, "entry-server.js");

const { render } = await import(pathToFileURL(entrada).href);
const html = render();

const arquivo = path.join(raiz, "dist", "index.html");
const modelo = await readFile(arquivo, "utf8");
if (!modelo.includes('<div id="root"></div>')) throw new Error("Marcador <div id=\"root\"></div> não encontrado em dist/index.html");
await writeFile(arquivo, modelo.replace('<div id="root"></div>', `<div id="root">${html}</div>`));
await rm(ssrDir, { recursive: true, force: true });
console.log(`Pré-renderizado: ${html.length} caracteres de HTML em dist/index.html`);
