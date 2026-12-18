import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { EquipmentsService } from './equipments.service.js';
import {
  CreateEquipmentSchema,
  QueryEquipmentsSchema,
  SearchEquipmentsSchema,
  UpdateEquipmentSchema,
  type CreateEquipmentInput,
  type QueryEquipmentsInput,
  type SearchEquipmentsInput,
  type UpdateEquipmentInput,
} from './schemas/equipment.schema.js';

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly service: EquipmentsService) {}

  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryEquipmentsSchema))
    query: QueryEquipmentsInput,
  ) {
    return this.service.findAll(
      query.category,
      query.status,
      query.page,
      query.limit,
    );
  }

  @Get('search')
  search(
    @Query(new ZodValidationPipe(SearchEquipmentsSchema))
    query: SearchEquipmentsInput,
  ) {
    return { data: this.service.search(query.q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  create(
    @Body(new ZodValidationPipe(CreateEquipmentSchema))
    dto: CreateEquipmentInput,
  ) {
    return this.service.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateEquipmentSchema))
    dto: UpdateEquipmentInput,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.service.remove(id);
  }
}
