/**
 * prisma.service.ts - Database Connection Service
 *
 * Extends PrismaClient to provide typed database access.
 * Uses Prisma v7's adapter-pg for PostgreSQL connection pooling.
 * Implements OnModuleInit/OnModuleDestroy for proper connection lifecycle.
 */
import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    const connectionString = process.env.DATABASE_URL;

    if (!connectionString) {
      throw new Error('DATABASE_URL is not defined in environment variables');
    }

    const adapter = new PrismaPg({ connectionString });

    // Prisma v7 requires passing an adapter (driver) instead of just connection string
    super({ adapter });
  }

  /** Called when the app starts - establishes DB connection */
  async onModuleInit() {
    await this.$connect();
    console.log('✅ Prisma connected');
  }

  /** Called when the app shuts down - closes DB connection */
  async onModuleDestroy() {
    await this.$disconnect();
    console.log('🔌 Prisma disconnected');
  }
}
