import {
  BadRequestException,
  ConflictException,
  InternalServerErrorException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { AppErrorCodes } from '../../../core/_shared/errors/app-error-codes';

export function mapAppErrorToHttp(err: any): Error {
  switch (err?.code) {
    case AppErrorCodes.USER_NOT_FOUND:
      return new NotFoundException('User not found');
    case AppErrorCodes.ERR_EMAIL_EXISTS:
      return new ConflictException('Email already exists');
    case AppErrorCodes.INVALID_CREDENTIALS:
      return new UnauthorizedException('Invalid credentials');
    case AppErrorCodes.VALIDATION_ERROR:
      return new BadRequestException(err?.message ?? 'Validation error');
    default:
      return new InternalServerErrorException('Unexpected error');
  }
}
