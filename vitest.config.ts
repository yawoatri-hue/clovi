import { existsSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { defineConfig } from "vitest/config"

// Les tests de la base lisent les clés locales dans .env.local (jamais dans le code).
if (existsSync(".env.local")) process.loadEnvFile(".env.local")

export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: { include: ["tests/unit/**/*.test.ts", "tests/db/**/*.test.ts"], environment: "node", testTimeout: 20000 },
})
