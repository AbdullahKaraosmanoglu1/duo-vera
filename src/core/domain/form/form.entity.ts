export class Form {
  constructor(
    public readonly id: string,
    public name: string,
    public schema: unknown = {},
    public readonly createdAt: Date = new Date(),
  ) {}
}
