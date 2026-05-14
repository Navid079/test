// src/common/base.repository.ts
import { Prisma } from "@prisma/client";

type PrismaModelDelegate<TDelegate> = {
  findUnique<TArgs extends Prisma.Args<TDelegate, "findUnique">>(
    args: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "findUnique">>,
  ): Promise<Prisma.Result<TDelegate, TArgs, "findUnique">>;

  findFirst<TArgs extends Prisma.Args<TDelegate, "findFirst">>(
    args?: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "findFirst">>,
  ): Promise<Prisma.Result<TDelegate, TArgs, "findFirst">>;

  findMany<TArgs extends Prisma.Args<TDelegate, "findMany">>(
    args?: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "findMany">>,
  ): Promise<Prisma.Result<TDelegate, TArgs, "findMany">>;

  create<TArgs extends Prisma.Args<TDelegate, "create">>(
    args: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "create">>,
  ): Promise<Prisma.Result<TDelegate, TArgs, "create">>;

  update<TArgs extends Prisma.Args<TDelegate, "update">>(
    args: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "update">>,
  ): Promise<Prisma.Result<TDelegate, TArgs, "update">>;

  upsert<TArgs extends Prisma.Args<TDelegate, "upsert">>(
    args: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "upsert">>,
  ): Promise<Prisma.Result<TDelegate, TArgs, "upsert">>;

  delete<TArgs extends Prisma.Args<TDelegate, "delete">>(
    args: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "delete">>,
  ): Promise<Prisma.Result<TDelegate, TArgs, "delete">>;

  deleteMany<TArgs extends Prisma.Args<TDelegate, "deleteMany">>(
    args?: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "deleteMany">>,
  ): Promise<Prisma.Result<TDelegate, TArgs, "deleteMany">>;

  updateMany<TArgs extends Prisma.Args<TDelegate, "updateMany">>(
    args: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "updateMany">>,
  ): Promise<Prisma.Result<TDelegate, TArgs, "updateMany">>;

  count<TArgs extends Prisma.Args<TDelegate, "count">>(
    args?: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "count">>,
  ): Promise<Prisma.Result<TDelegate, TArgs, "count">>;
};

export abstract class BaseRepository<TDelegate> {
  protected constructor(
    protected readonly model: PrismaModelDelegate<TDelegate>,
  ) {}

  findUnique<TArgs extends Prisma.Args<TDelegate, "findUnique">>(
    args: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "findUnique">>,
  ): Promise<Prisma.Result<TDelegate, TArgs, "findUnique">> {
    return this.model.findUnique(args);
  }

  findFirst<TArgs extends Prisma.Args<TDelegate, "findFirst">>(
    args?: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "findFirst">>,
  ): Promise<Prisma.Result<TDelegate, TArgs, "findFirst">> {
    return this.model.findFirst(args);
  }

  findMany<TArgs extends Prisma.Args<TDelegate, "findMany">>(
    args?: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "findMany">>,
  ): Promise<Prisma.Result<TDelegate, TArgs, "findMany">> {
    return this.model.findMany(args);
  }

  create<TArgs extends Prisma.Args<TDelegate, "create">>(
    args: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "create">>,
  ): Promise<Prisma.Result<TDelegate, TArgs, "create">> {
    return this.model.create(args);
  }

  update<TArgs extends Prisma.Args<TDelegate, "update">>(
    args: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "update">>,
  ): Promise<Prisma.Result<TDelegate, TArgs, "update">> {
    return this.model.update(args);
  }

  upsert<TArgs extends Prisma.Args<TDelegate, "upsert">>(
    args: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "upsert">>,
  ): Promise<Prisma.Result<TDelegate, TArgs, "upsert">> {
    return this.model.upsert(args);
  }

  delete<TArgs extends Prisma.Args<TDelegate, "delete">>(
    args: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "delete">>,
  ): Promise<Prisma.Result<TDelegate, TArgs, "delete">> {
    return this.model.delete(args);
  }

  deleteMany<TArgs extends Prisma.Args<TDelegate, "deleteMany">>(
    args?: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "deleteMany">>,
  ): Promise<Prisma.Result<TDelegate, TArgs, "deleteMany">> {
    return this.model.deleteMany(args);
  }

  updateMany<TArgs extends Prisma.Args<TDelegate, "updateMany">>(
    args: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "updateMany">>,
  ): Promise<Prisma.Result<TDelegate, TArgs, "updateMany">> {
    return this.model.updateMany(args);
  }

  count<TArgs extends Prisma.Args<TDelegate, "count">>(
    args?: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "count">>,
  ): Promise<Prisma.Result<TDelegate, TArgs, "count">> {
    return this.model.count(args);
  }
}
