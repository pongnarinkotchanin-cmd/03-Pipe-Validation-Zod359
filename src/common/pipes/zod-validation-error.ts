import { BadRequestException } from '@nestjs/common';
import { ZodError } from 'zod';

export function throwZodValidationError(error: ZodError): never {
  const errors = error.issues.map((issue) => ({
    field: issue.path.length > 0 ? issue.path.join('.') : 'body',
    message: issue.message,
  }));
  throw new BadRequestException({
    statusCode: 400,
    message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
    errors,
  });
}
