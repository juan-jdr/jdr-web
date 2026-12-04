import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Regla de diseño: cero `uppercase` (Tailwind) en el código. Ver también scripts/check-no-uppercase.mjs.
const noUppercase = {
  "no-restricted-syntax": [
    "error",
    {
      selector: "Literal[value=/(^|[\\s\"'`:])uppercase([\\s\"'`]|$)/]",
      message: "Prohibido `uppercase`: usa sentence case (ver CLAUDE.md, reglas de diseño).",
    },
    {
      selector: "TemplateElement[value.raw=/(^|[\\s:])uppercase([\\s]|$)/]",
      message: "Prohibido `uppercase`: usa sentence case (ver CLAUDE.md, reglas de diseño).",
    },
  ],
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  { files: ["src/**/*.{ts,tsx}"], rules: noUppercase },
  globalIgnores([
    ".next/**",
    ".next.nosync/**",
    "node_modules.nosync/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "assets/**",
  ]),
]);

export default eslintConfig;
