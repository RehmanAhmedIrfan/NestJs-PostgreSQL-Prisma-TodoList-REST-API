/**
 * main.ts - Application Entry Point
 *
 * This is the bootstrap file that starts the NestJS application.
 * It loads environment variables first, then creates and starts the HTTP server.
 */
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as dotenv from 'dotenv';

// Load .env file immediately so DATABASE_URL, JWT_SECRET, etc. are available before app creation
dotenv.config();

/**
 * Bootstrap function: Creates the NestJS application instance and starts listening for HTTP requests.
 * Uses PORT from environment (default 3000) if not set.
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
