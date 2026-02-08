/**
 * todos.module.ts - Todos Module
 *
 * Provides CRUD operations for todos. All todo endpoints require JWT auth
 * (JwtAuthGuard is applied at controller level). Each user only sees their own todos.
 */
import { Module } from '@nestjs/common';
import { TodosService } from './todos.service';
import { TodosController } from './todos.controller';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [TodosService],
  controllers: [TodosController],
})
export class TodosModule {}
