/**
 * users.module.ts - Users Module
 *
 * Provides UsersService for user CRUD operations. No public controller here—
 * user creation is done via AuthController (register). UsersService is exported
 * so AuthModule can inject it for registration and login lookups.
 */
import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
