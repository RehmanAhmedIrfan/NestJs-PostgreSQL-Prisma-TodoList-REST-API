/**
 * jwt.strategy.ts - Passport JWT Strategy
 *
 * Validates JWTs from the Authorization: Bearer <token> header.
 * Uses JWT_SECRET to verify the signature. The validate() return value
 * is attached to req.user for use in controllers (e.g. req.user.userId).
 */
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private config: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: config.get('JWT_SECRET'),
    });
  }

  /** Called after JWT signature is verified. Return value becomes req.user */
  async validate(payload: any) {
    return { userId: payload.sub, email: payload.email };
  }
}
