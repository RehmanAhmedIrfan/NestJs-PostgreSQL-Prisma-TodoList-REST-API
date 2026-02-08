/**
 * todos.service.ts - Todos Business Logic
 *
 * CRUD operations for todos, scoped by userId. findOne validates ownership
 * before returning; update and remove use findOne to ensure the todo belongs
 * to the user before modifying or deleting.
 */
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { mapPrismaError } from '../prisma/prisma-exception.util';

@Injectable()
export class TodosService {
  constructor(private prisma: PrismaService) {}

  /** Creates a todo for the given user. Title is required. */
  async create(userId: number, data: { title: string; description?: string }) {
    if (!data?.title) {
      throw new BadRequestException('Todo title is required');
    }

    try {
      return await this.prisma.todo.create({
        data: { ...data, userId },
      });
    } catch (error) {
      mapPrismaError(error, 'Failed to create todo');
    }
  }

  /** Returns all todos for the given user */
  async findAll(userId: number) {
    try {
      return await this.prisma.todo.findMany({ where: { userId } });
    } catch (error) {
      mapPrismaError(error, 'Failed to fetch todos');
    }
  }

  /** Returns a single todo by id if it belongs to the user. Throws 404 otherwise. */
  async findOne(userId: number, id: number) {
    if (!Number.isFinite(id)) {
      throw new BadRequestException('Todo id must be a number');
    }

    try {
      const todo = await this.prisma.todo.findFirst({ where: { id, userId } });
      if (!todo) throw new NotFoundException('Todo not found');
      return todo;
    } catch (error) {
      mapPrismaError(error, 'Failed to fetch todo');
    }
  }

  /** Updates a todo. findOne ensures ownership before allowing update. */
  async update(userId: number, id: number, data: any) {
    if (!Number.isFinite(id)) {
      throw new BadRequestException('Todo id must be a number');
    }

    await this.findOne(userId, id);

    try {
      return await this.prisma.todo.update({ where: { id }, data });
    } catch (error) {
      mapPrismaError(error, 'Failed to update todo');
    }
  }

  /** Deletes a todo. findOne ensures ownership before allowing delete. */
  async remove(userId: number, id: number) {
    if (!Number.isFinite(id)) {
      throw new BadRequestException('Todo id must be a number');
    }

    await this.findOne(userId, id);

    try {
      return await this.prisma.todo.delete({ where: { id } });
    } catch (error) {
      mapPrismaError(error, 'Failed to delete todo');
    }
  }
}
