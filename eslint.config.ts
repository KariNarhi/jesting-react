import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import globals from "globals";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";

export default defineConfig(
  { ignores: ["dist", "node_modules", "test-report", "coverage"] },
  { settings: { react: { version: "detect" } } },
  js.configs.recommended,
  tseslint.configs.recommended,
  react.configs.flat.recommended,
  react.configs.flat["jsx-runtime"],
  reactHooks.configs.flat.recommended,
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: { "react/prop-types": "off" },
  },
  {
    files: ["**/*.{spec,test}.{ts,tsx}"],
    languageOptions: { globals: { ...globals.vitest } },
  },
  {
    files: ["vite.config.ts", "eslint.config.ts"],
    languageOptions: { globals: globals.node },
  }
);
