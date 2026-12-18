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
import { MenusService } from './menus.service.js';
import {
  CreateMenuSchema,
  QueryMenusSchema,
  SearchMenusSchema,
  UpdateMenuSchema,
  type CreateMenuInput,
  type QueryMenusInput,
  type SearchMenusInput,
  type UpdateMenuInput,
} from './schemas/menu.schema.js';

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly service: MenusService) {}

  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryMenusSchema)) query: QueryMenusInput,
  ) {
    return this.service.findAll(
      query.category,
      query.shop,
      query.maxPrice,
      query.page,
      query.limit,
    );
  }

  @Get('search')
  search(
    @Query(new ZodValidationPipe(SearchMenusSchema)) query: SearchMenusInput,
  ) {
    return { data: this.service.search(query.q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body(new ZodValidationPipe(CreateMenuSchema)) dto: CreateMenuInput) {
    return this.service.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateMenuSchema)) dto: UpdateMenuInput,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.service.remove(id);
  }
}
