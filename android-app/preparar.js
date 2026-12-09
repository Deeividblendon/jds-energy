// Copia o app do site para www/, trocando o que só faz sentido no navegador.
const fs = require("fs"), p = require("path");
const raiz = p.join(__dirname, ".."), www = p.join(__dirname, "www");
fs.rmSync(www, { recursive: true, force: true });
fs.mkdirSync(www);
for (const f of ["app.js", "dados.js", "logo.png"]) fs.copyFileSync(p.join(raiz, f), p.join(www, f));
fs.copyFileSync(p.join(__dirname, "node_modules", "jspdf", "dist", "jspdf.umd.min.js"), p.join(www, "jspdf.umd.min.js"));
const h = fs.readFileSync(p.join(raiz, "index.html"), "utf8")
  .replace('<html lang="pt-BR" data-local>', '<html lang="pt-BR" data-local data-nativo>')
  .replace(/<script src="https:\/\/cdnjs[^>]*jspdf[^>]*><\/script>/, '<script src="jspdf.umd.min.js" defer></script>')
  .replace(/<link rel="manifest"[^>]*>\n/, "");
if (!h.includes("data-nativo") || h.includes("cdnjs")) throw new Error("O index.html mudou: ajuste preparar.js");
fs.writeFileSync(p.join(www, "index.html"), h);
console.log("www pronto");
