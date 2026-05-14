// base.repository.ts
import { Prisma } from "@prisma/client";

export abstract class BaseRepository<
  TDelegate extends {
    findUnique: (...args: never[]) => Promise<unknown>;
    findFirst: (...args: never[]) => Promise<unknown>;
    findMany: (...args: never[]) => Promise<unknown>;
    create: (...args: never[]) => Promise<unknown>;
    update: (...args: never[]) => Promise<unknown>;
    upsert: (...args: never[]) => Promise<unknown>;
    delete: (...args: never[]) => Promise<unknown>;
    deleteMany: (...args: never[]) => Promise<unknown>;
    updateMany: (...args: never[]) => Promise<unknown>;
    count: (...args: never[]) => Promise<unknown>;
  },
> {
  protected constructor(protected readonly model: TDelegate) {}

  findUnique<TArgs extends Prisma.Args<TDelegate, "findUnique">>(
    args: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "findUnique">>,
  ): Prisma.Result<TDelegate, TArgs, "findUnique"> {
    return this.model.findUnique(args) as Prisma.Result<
      TDelegate,
      TArgs,
      "findUnique"
    >;
  }

  findFirst<TArgs extends Prisma.Args<TDelegate, "findFirst">>(
    args?: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "findFirst">>,
  ): Prisma.Result<TDelegate, TArgs, "findFirst"> {
    return this.model.findFirst(args) as Prisma.Result<
      TDelegate,
      TArgs,
      "findFirst"
    >;
  }

  findMany<TArgs extends Prisma.Args<TDelegate, "findMany">>(
    args?: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "findMany">>,
  ): Prisma.Result<TDelegate, TArgs, "findMany"> {
    return this.model.findMany(args) as Prisma.Result<
      TDelegate,
      TArgs,
      "findMany"
    >;
  }

  create<TArgs extends Prisma.Args<TDelegate, "create">>(
    args: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "create">>,
  ): Prisma.Result<TDelegate, TArgs, "create"> {
    return this.model.create(args) as Prisma.Result<
      TDelegate,
      TArgs,
      "create"
    >;
  }

  update<TArgs extends Prisma.Args<TDelegate, "update">>(
    args: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "update">>,
  ): Prisma.Result<TDelegate, TArgs, "update"> {
    return this.model.update(args) as Prisma.Result<
      TDelegate,
      TArgs,
      "update"
    >;
  }

  upsert<TArgs extends Prisma.Args<TDelegate, "upsert">>(
    args: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "upsert">>,
  ): Prisma.Result<TDelegate, TArgs, "upsert"> {
    return this.model.upsert(args) as Prisma.Result<
      TDelegate,
      TArgs,
      "upsert"
    >;
  }

  delete<TArgs extends Prisma.Args<TDelegate, "delete">>(
    args: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "delete">>,
  ): Prisma.Result<TDelegate, TArgs, "delete"> {
    return this.model.delete(args) as Prisma.Result<
      TDelegate,
      TArgs,
      "delete"
    >;
  }

  deleteMany<TArgs extends Prisma.Args<TDelegate, "deleteMany">>(
    args?: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "deleteMany">>,
  ): Prisma.Result<TDelegate, TArgs, "deleteMany"> {
    return this.model.deleteMany(args) as Prisma.Result<
      TDelegate,
      TArgs,
      "deleteMany"
    >;
  }

  updateMany<TArgs extends Prisma.Args<TDelegate, "updateMany">>(
    args: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "updateMany">>,
  ): Prisma.Result<TDelegate, TArgs, "updateMany"> {
    return this.model.updateMany(args) as Prisma.Result<
      TDelegate,
      TArgs,
      "updateMany"
    >;
  }

  count<TArgs extends Prisma.Args<TDelegate, "count">>(
    args?: Prisma.Exact<TArgs, Prisma.Args<TDelegate, "count">>,
  ): Prisma.Result<TDelegate, TArgs, "count"> {
    return this.model.count(args) as Prisma.Result<
      TDelegate,
      TArgs,
      "count"
    >;
  }
}
