import {
  PipeTransform,
  Injectable,
} from '@nestjs/common';
import { ZodType } from 'zod';
import { throwZodValidationError } from './zod-validation-error.js';

@Injectable()
export class ZodValidationPipe implements PipeTransform {
  constructor(private readonly schema: ZodType) {}

  transform(value: unknown) {
    const result = this.schema.safeParse(value);
    if (!result.success) {
      throwZodValidationError(result.error);
    }
    // คืนค่าที่ผ่านการแปลงชนิด (coerce) และตัดเขตข้อมูลส่วนเกินแล้ว
    return result.data;
  }
}