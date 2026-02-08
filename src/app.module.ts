/**
 * app.module.ts - Root Application Module
 *
 * This is the root module that ties all feature modules together.
 * Imports ConfigModule for env vars, PrismaModule for DB, AuthModule for JWT auth,
 * UsersModule and TodosModule for business logic.
 */
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { TodosModule } from './todos/todos.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    // Loads .env and exposes ConfigService globally so any module can inject it
    ConfigModule.forRoot({ isGlobal: true }),
    AuthModule,
    UsersModule,
    TodosModule,
    PrismaModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
