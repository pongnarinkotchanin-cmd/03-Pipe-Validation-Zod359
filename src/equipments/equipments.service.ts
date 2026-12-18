import { Injectable, NotFoundException } from '@nestjs/common';
import { throwZodValidationError } from '../common/pipes/zod-validation-error.js';
import { Equipment, equipments } from './equipments.data.js';
import {
  CreateEquipmentSchema,
  type CreateEquipmentInput,
  type UpdateEquipmentInput,
} from './schemas/equipment.schema.js';

@Injectable()
export class EquipmentsService {
  private items: Equipment[] = [...equipments];
  private nextId = 11;

  findAll(category: string | undefined, status: string | undefined, page: number, limit: number) {
    const filtered = this.items.filter((item) =>
      (!category || item.category === category) && (!status || item.status === status),
    );
    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: { page, limit, total: filtered.length, totalPages: Math.ceil(filtered.length / limit) },
    };
  }

  search(keyword: string) {
    const k = keyword.toLowerCase();
    return this.items.filter((item) => item.name.toLowerCase().includes(k));
  }

  findOne(id: number): Equipment {
    const item = this.items.find((entry) => entry.id === id);
    if (!item) throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    return item;
  }

  create(dto: CreateEquipmentInput): Equipment {
    const item: Equipment = { id: this.nextId++, ...dto };
    this.items.push(item);
    return item;
  }

  update(id: number, changes: UpdateEquipmentInput): Equipment {
    const item = this.findOne(id);
    const result = CreateEquipmentSchema.safeParse({ ...item, ...changes });
    if (!result.success) throwZodValidationError(result.error);
    Object.assign(item, changes);
    return item;
  }

  remove(id: number): void {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }
}
