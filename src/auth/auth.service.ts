/**
 * auth.service.ts - Authentication Business Logic
 *
 * Handles user registration (with bcrypt password hashing) and login (JWT issuance).
 * Uses UsersService for DB operations and mapPrismaError for consistent error handling.
 */
import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { mapPrismaError } from '../prisma/prisma-exception.util';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  /**
   * Registers a new user. Passwords are hashed with bcrypt (10 rounds) before storage.
   * Returns { email, id } on success. Throws on duplicate email (via mapPrismaError).
   */
  async register(email: string, password: string) {
    if (!email || !password) {
      throw new BadRequestException('Email and password are required');
    }

    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await this.usersService.create({
        email,
        password: hashedPassword,
      });
      return { email: user.email, id: user.id };
    } catch (error) {
      mapPrismaError(error, 'Failed to register user');
    }
  }

  /**
   * Authenticates user with email/password. Returns JWT access_token if valid.
   * Uses bcrypt.compare to verify password. Throws UnauthorizedException for invalid credentials.
   */
  async login(email: string, password: string) {
    if (!email || !password) {
      throw new BadRequestException('Email and password are required');
    }

    try {
      const user = await this.usersService.findByEmail(email);
      if (!user) {
        throw new UnauthorizedException('Invalid credentials');
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        throw new UnauthorizedException('Invalid credentials');
      }

      const payload = { sub: user.id, email: user.email };
      return { access_token: this.jwtService.sign(payload) };
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      mapPrismaError(error, 'Failed to login user');
    }
  }
}
