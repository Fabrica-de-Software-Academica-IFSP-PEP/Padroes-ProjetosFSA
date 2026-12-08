// ESLint base dos projetos da Fábrica (ESLint 9+, TypeScript).
// Liga só regras que evitam bug. Formatação fica com o Prettier ou o formatador do editor.
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(
  { ignores: ["dist/", "build/", "coverage/", "node_modules/"] },
  {
    files: ["**/*.ts"],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: { "@typescript-eslint": tseslint.plugin },
    rules: {
      // catch vazio esconde o erro até ele aparecer em produção.
      "no-empty": ["error", { allowEmptyCatch: false }],
      // Promessa sem await: a falha some e a ordem das operações deixa de ser garantida.
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_", caughtErrors: "none" },
      ],
      eqeqeq: ["warn", "smart"],
      "@typescript-eslint/no-explicit-any": "warn",
      "no-console": ["warn", { allow: ["warn", "error"] }],
    },
  },
);
