import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';

export class LoginCommand {
  constructor(
    public readonly email: string,
    public readonly password: string,
  ) {}
}

@CommandHandler(LoginCommand)
export class LoginNestHandler implements ICommandHandler<LoginCommand, string> {
  async execute(_: LoginCommand): Promise<string> {
    // TODO: Core uygulama katmanına delege et
    return 'TODO:jwt-token';
  }
}
