import { Controller, Post, Body } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { LoginUserCommand } from 'src/core/application/auth/command/login-user.command';
import { CreateUserCommand } from 'src/core/application/user/commands/create-user.command';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly commandBus: CommandBus) { }

  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.commandBus.execute(new LoginUserCommand(dto.email, dto.password));
  }

  @Post('register')
  async register(@Body() b: RegisterDto) {
    const id = await this.commandBus.execute(new CreateUserCommand(b.email, b.password, b.name));
    return { id };
  }
}
