/**
 * prisma.module.ts - Prisma Database Module
 *
 * Provides PrismaService to the entire application.
 * @Global() means any module can inject PrismaService without explicitly importing PrismaModule.
 */
import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { ConfigModule } from '@nestjs/config';

@Global()
@Module({
  imports: [ConfigModule],
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
