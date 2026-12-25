import { createRequire, registerHooks } from "node:module";
import { defineConfig, globalIgnores } from "eslint/config";

// typescript-eslint can't load TypeScript 7, which has no compiler API yet.
// Inside the ESLint process only, resolve "typescript" to version 6. Remove
// this and the `typescript-6` package once typescript-eslint supports 7.x.
registerHooks({
  resolve: (specifier, context, nextResolve) =>
    nextResolve(
      specifier.replace(/^typescript(?=$|\/)/, "typescript-6"),
      context
    ),
});

// Loaded with require so that it runs after the hook above is in place.
const require = createRequire(import.meta.url);

export default defineConfig([
  ...require("eslint-config-next/core-web-vitals"),
  ...require("eslint-config-next/typescript"),
  // eslint-plugin-react's version detection calls an API ESLint 10 removed.
  { settings: { react: { version: "19.2" } } },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
