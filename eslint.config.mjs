import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import next from "@next/eslint-plugin-next";
import react from "@eslint-react/eslint-plugin";
import hooks from "eslint-plugin-react-hooks";
import a11y from "eslint-plugin-jsx-a11y-x";
import imports from "eslint-plugin-import-x";
import globals from "globals";
import ts from "typescript-eslint";

// Use the Next plugin directly so each companion plugin supports ESLint 10.
export default defineConfig(
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
  {
    files: ["**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"],
    extends: [js.configs.recommended],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    plugins: { "@next/next": next, "import-x": imports },
    rules: {
      ...next.configs.recommended.rules,
      ...next.configs["core-web-vitals"].rules,
      "import-x/no-anonymous-default-export": "warn",
    },
  },
  {
    files: ["**/*.{ts,tsx,mts,cts}"],
    extends: [ts.configs.recommended],
  },
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    extends: [
      react.configs["recommended-typescript"],
      hooks.configs.flat.recommended,
      a11y.configs.recommended,
    ],
  },
);
