import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';

export class ListFormsQuery {
  constructor(public readonly search?: string) {}
}

@QueryHandler(ListFormsQuery)
export class ListFormsNestHandler
  implements IQueryHandler<ListFormsQuery, any[]>
{
  async execute(_: ListFormsQuery): Promise<any[]> {
    // TODO: Core'dan listele
    return [];
  }
}
