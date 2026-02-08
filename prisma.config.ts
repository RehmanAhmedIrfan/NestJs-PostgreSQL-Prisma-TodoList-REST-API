/**
 * prisma.config.ts (root) - Prisma Project Configuration
 *
 * Root-level Prisma config. Points to schema and migrations, loads DATABASE_URL.
 * Loads dotenv so .env is available when running Prisma CLI commands.
 */
import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env["DATABASE_URL"],
  },
});
