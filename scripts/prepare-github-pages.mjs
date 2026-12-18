import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// GitHub Pages has no Apache rewrite rules. Validate the five rendered pages
// before upload, so a successful deployment cannot contain an empty directory.
const output = "dist/client";
for (const route of ["", "empresa", "assistencia-tecnica", "produtos", "contato"]) {
  const page = join(output, route, "index.html");
  if (!existsSync(page)) throw new Error(`Página não gerada: ${page}`);
}
writeFileSync(join(output, ".nojekyll"), "");
console.log("GitHub Pages: início e quatro páginas preparados para acesso direto.");