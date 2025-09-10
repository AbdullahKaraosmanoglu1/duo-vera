import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';

export class RegisterCommand {
  constructor(
    public readonly email: string,
    public readonly password: string,
  ) {}
}

@CommandHandler(RegisterCommand)
export class RegisterNestHandler
  implements ICommandHandler<RegisterCommand, string>
{
  async execute(_: RegisterCommand): Promise<string> {
    // TODO: Core uygulama katmanına delege et ve yeni kullanıcı id'si döndür
    return 'TODO:user-id';
  }
}
