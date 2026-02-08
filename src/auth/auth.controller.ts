/**
 * auth.controller.ts - Authentication HTTP Endpoints
 *
 * Routes under /auth:
 * - POST /auth/register - Create new user (email, password)
 * - POST /auth/login - Returns JWT access_token
 * - GET /auth/profile - Returns current user (requires valid JWT)
 */
import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  /** Register a new user. Password is hashed before storage. */
  @Post('register')
  async register(@Body() body: { email: string; password: string }) {
    return this.authService.register(body.email, body.password);
  }

  /** Login with email/password. Returns { access_token: "..." } for use in Authorization header. */
  @Post('login')
  async login(@Body() body: { email: string; password: string }) {
    return this.authService.login(body.email, body.password);
  }

  /** Get current user info. Requires Bearer token in Authorization header. req.user is set by JwtStrategy.validate(). */
  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Request() req: any) {
    return req.user;
  }
}
