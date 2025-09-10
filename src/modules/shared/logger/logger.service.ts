import { Injectable } from '@nestjs/common';

@Injectable()
export class LoggerService {
  setComponent(_: string) {}
  debug(message: string, meta: any = {}) {
    console.debug(message, meta);
  }
  info(message: string, meta: any = {}) {
    console.info(message, meta);
  }
  warn(message: string, meta: any = {}) {
    console.warn(message, meta);
  }
  error(message: string, meta: any = {}) {
    console.error(message, meta);
  }
}
