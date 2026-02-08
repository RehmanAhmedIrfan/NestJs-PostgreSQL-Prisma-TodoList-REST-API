/**
 * jwt-auth.guard.ts - JWT Authentication Guard
 *
 * Protects routes by requiring a valid JWT in the Authorization: Bearer <token> header.
 * Uses passport-jwt 'jwt' strategy (configured in jwt.strategy.ts).
 * When applied with @UseGuards(JwtAuthGuard), unauthenticated requests return 401.
 */
import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
