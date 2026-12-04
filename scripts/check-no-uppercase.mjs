// Regla de diseño: nunca texto en mayúsculas por estilo (sentence case siempre).
// Falla si encuentra la utilidad de Tailwind o la propiedad CSS que fuerzan mayúsculas.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const ROOT = "src";
const EXT = new Set([".ts", ".tsx", ".css", ".mdx"]);
const FORBIDDEN = [
  /(?<![\w-])uppercase(?![\w-])/,
  /text-transform\s*:\s*uppercase/,
];

const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (EXT.has(extname(p))) files.push(p);
  }
})(ROOT);

let failures = 0;
for (const file of files) {
  readFileSync(file, "utf8")
    .split("\n")
    .forEach((line, i) => {
      if (FORBIDDEN.some((re) => re.test(line))) {
        console.error(`${file}:${i + 1}: prohibido forzar mayúsculas -> ${line.trim()}`);
        failures++;
      }
    });
}

if (failures) {
  console.error(`\n${failures} infracción(es) de la regla "nunca texto en mayúsculas".`);
  process.exit(1);
}
console.log("check:text OK (sin mayúsculas forzadas)");
