import { Injectable, NotFoundException } from '@nestjs/common';
import { throwZodValidationError } from '../common/pipes/zod-validation-error.js';
import { Menu, menus } from './menus.data.js';
import {
  CreateMenuSchema,
  type CreateMenuInput,
  type UpdateMenuInput,
} from './schemas/menu.schema.js';

@Injectable()
export class MenusService {
  private items: Menu[] = [...menus];
  private nextId = 11;

  findAll(
    category: Menu['category'] | undefined,
    shop: string | undefined,
    maxPrice: number | undefined,
    page: number,
    limit: number,
  ) {
    const filtered = this.items.filter((item) =>
      (!category || item.category === category) &&
      (!shop || item.shop === shop) &&
      (maxPrice === undefined || item.price <= maxPrice),
    );
    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: { page, limit, total: filtered.length, totalPages: Math.ceil(filtered.length / limit) },
    };
  }

  search(keyword: string) {
    const k = keyword.toLowerCase();
    return this.items.filter((item) =>
      item.name.toLowerCase().includes(k) || item.shop.toLowerCase().includes(k),
    );
  }

  findOne(id: number): Menu {
    const item = this.items.find((entry) => entry.id === id);
    if (!item) throw new NotFoundException(`ไม่พบเมนูรหัส ${id}`);
    return item;
  }

  create(dto: CreateMenuInput): Menu {
    const item: Menu = { id: this.nextId++, ...dto };
    this.items.push(item);
    return item;
  }

  update(id: number, changes: UpdateMenuInput): Menu {
    const item = this.findOne(id);
    const result = CreateMenuSchema.safeParse({ ...item, ...changes });
    if (!result.success) throwZodValidationError(result.error);
    Object.assign(item, changes);
    return item;
  }

  remove(id: number): void {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }
}
