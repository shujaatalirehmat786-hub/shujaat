import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // React Three Fiber convention: materials/uniforms created once (useMemo) are mutated inside
    // useFrame, outside React render. The React Compiler purity/immutability rules don't model the
    // render loop, so they're scoped off for the three.js scene folder only.
    files: ["components/three/**"],
    rules: { "react-hooks/immutability": "off", "react-hooks/purity": "off" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "public/**",
    "scripts/**",
  ]),
]);

export default eslintConfig;
