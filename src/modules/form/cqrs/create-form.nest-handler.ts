import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';

export class CreateFormCommand {
  constructor(
    public readonly name: string,
    public readonly schema?: unknown,
  ) {}
}

@CommandHandler(CreateFormCommand)
export class CreateFormNestHandler
  implements ICommandHandler<CreateFormCommand, string>
{
  async execute(cmd: CreateFormCommand): Promise<string> {
    // TODO: Core Form oluşturma akışı
    return `TODO:form-id:${cmd.name}`;
  }
}
