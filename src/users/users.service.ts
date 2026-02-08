/**
 * users.service.ts - User Data Access Service
 *
 * Handles user creation and lookup. Used by AuthService for registration
 * (create) and login (findByEmail). Passwords should already be hashed
 * by the caller before calling create().
 */
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { mapPrismaError } from '../prisma/prisma-exception.util';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  /** Creates a new user. Throws ConflictException if email already exists. */
  async create(data: { email: string; password: string }) {
    try {
      return await this.prisma.user.create({ data });
    } catch (error) {
      mapPrismaError(error, 'Failed to create user');
    }
  }

  /** Finds a user by email. Returns null if not found. */
  async findByEmail(email: string) {
    return this.prisma.user.findUnique({ where: { email } });
  }
}
