// Copia o _shell.html do build para index.html: o Apache da KingHost abre
// index.html por padrao, mesmo se o .htaccess gerado pela integracao falhar.
import { copyFileSync, existsSync } from "node:fs";

for (const dir of ["dist/client", "dist"]) {
  if (existsSync(`${dir}/_shell.html`)) {
    copyFileSync(`${dir}/_shell.html`, `${dir}/index.html`);
    console.log(`postbuild: ${dir}/index.html criado a partir do _shell.html`);
    process.exit(0);
  }
}
console.warn("postbuild: _shell.html nao encontrado; index.html nao criado");
