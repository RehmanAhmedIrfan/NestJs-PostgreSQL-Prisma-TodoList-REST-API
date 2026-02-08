/**
 * prisma/prisma.config.ts - Prisma CLI Configuration
 *
 * Used by Prisma CLI commands (prisma migrate, prisma generate, etc.).
 * In Prisma v7, the database URL is configured here instead of schema.prisma.
 * env('DATABASE_URL') reads from process.env or .env file.
 */
import { defineConfig, env } from 'prisma/config';

export default defineConfig({
  datasource: {
    url: env('DATABASE_URL'),
  },
});
