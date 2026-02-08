/**
 * prisma-exception.util.ts - Prisma Error Mapper
 *
 * Converts raw Prisma errors into NestJS HTTP exceptions.
 * This keeps database details (e.g. table/column names) from leaking to clients
 * and returns appropriate status codes (409 Conflict, 400 Bad Request, 500 Internal).
 *
 * Common Prisma error codes:
 * - P2002: Unique constraint violation (e.g. duplicate email)
 * - P2025: Record not found for update/delete
 */
import {
  BadRequestException,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';

type PrismaClientKnownRequestError = Prisma.PrismaClientKnownRequestError;

/**
 * Maps a Prisma error to a NestJS HTTP exception and throws it.
 * @param error - The caught error from a Prisma operation
 * @param defaultMessage - Message used when error doesn't match known Prisma codes
 */
export function mapPrismaError(error: unknown, defaultMessage: string): never {
  if (isPrismaKnownError(error)) {
    if (error.code === 'P2002') {
      throw new ConflictException(
        'Resource with the same unique field already exists',
      );
    }

    if (error.code === 'P2025') {
      throw new BadRequestException('Requested record does not exist');
    }
  }

  throw new InternalServerErrorException(defaultMessage);
}

/** Type guard to check/confirm if error is a Prisma known request error */
function isPrismaKnownError(error: unknown): error is PrismaClientKnownRequestError {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    typeof (error as { code: unknown }).code === 'string'
  );
}
