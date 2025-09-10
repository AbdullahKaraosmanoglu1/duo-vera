import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { FormController } from './http/form.controller';
import { CreateFormNestHandler } from './cqrs/create-form.nest-handler';
import { ListFormsNestHandler } from './cqrs/list-forms.nest-handler';

@Module({
  imports: [CqrsModule],
  controllers: [FormController],
  providers: [CreateFormNestHandler, ListFormsNestHandler],
})
export class FormModule {}
