import { Injectable } from '@nestjs/common';

@Injectable()
export class ConfigService {
  get(key: string, fallback?: string): string | undefined {
    return process.env[key] ?? fallback;
  }
  getNumber(key: string, fallback?: number): number | undefined {
    const v = process.env[key];
    return v !== undefined ? Number(v) : fallback;
  }
  getBoolean(key: string, fallback = false): boolean {
    const v = process.env[key];
    return v !== undefined
      ? ['1', 'true', 'yes'].includes(v.toLowerCase())
      : fallback;
  }
}
