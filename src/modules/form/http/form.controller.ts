import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { CreateFormDto } from './dto/create-form.dto';
import { CreateFormCommand } from '../cqrs/create-form.nest-handler';
import { ListFormsQuery } from '../cqrs/list-forms.nest-handler';

@Controller('forms')
export class FormController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  create(@Body() dto: CreateFormDto) {
    return this.commandBus.execute(new CreateFormCommand(dto.name, dto.schema));
  }

  @Get()
  list(@Query('q') q?: string) {
    return this.queryBus.execute(new ListFormsQuery(q));
  }
}
