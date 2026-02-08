/**
 * app.service.ts - Root Application Service
 *
 * Simple service used by AppController for the root endpoint.
 * Kept minimal since most logic lives in Auth, Users, and Todos modules.
 */
import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  /** Returns a greeting string for the root GET endpoint */
  getHello(): string {
    return 'Hello World!';
  }
}
