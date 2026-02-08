/**
 * todos.controller.ts - Todos HTTP Endpoints
 *
 * All routes require JWT auth (Authorization: Bearer <token>).
 * userId comes from req.user (set by JwtStrategy) to scope todos per user.
 *
 * Routes:
 * - POST /todos - Create todo
 * - GET /todos - List current user's todos
 * - GET /todos/:id - Get one todo
 * - PUT /todos/:id - Update todo
 * - DELETE /todos/:id - Delete todo
 */
import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Delete,
  Put,
  UseGuards,
  Request,
} from '@nestjs/common';
import { TodosService } from './todos.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('todos')
@UseGuards(JwtAuthGuard) // All todo routes require authentication
export class TodosController {
  constructor(private todosService: TodosService) {}

  /** Create a new todo for the authenticated user */
  @Post()
  create(
    @Request() req,
    @Body() body: { title: string; description?: string },
  ) {
    return this.todosService.create(req.user.userId, body);
  }

  /** Get all todos for the authenticated user */
  @Get()
  findAll(@Request() req) {
    return this.todosService.findAll(req.user.userId);
  }

  /** Get a single todo by id. Returns 404 if not found or not owned by user. */
  @Get(':id')
  findOne(@Request() req, @Param('id') id: string) {
    return this.todosService.findOne(req.user.userId, Number(id));
  }

  /** Update a todo. Validates ownership before updating. */
  @Put(':id')
  update(@Request() req, @Param('id') id: string, @Body() body: any) {
    return this.todosService.update(req.user.userId, Number(id), body);
  }

  /** Delete a todo. Validates ownership before deleting. */
  @Delete(':id')
  remove(@Request() req, @Param('id') id: string) {
    return this.todosService.remove(req.user.userId, Number(id));
  }
}
