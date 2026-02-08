/**
 * app.controller.ts - Root Controller
 *
 * Handles requests at the root path (/).
 * Used mainly as a health-check or welcome endpoint.
 */
import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller() // Base path is / (root)
export class AppController {
  constructor(private readonly appService: AppService) {}

  /** GET / - Returns a simple greeting string */
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
