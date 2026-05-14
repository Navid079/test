import { Prisma } from '@prisma/client';

type FindUniqueDelegate<TDelegate> = {
  findUnique<TArgs extends Prisma.Args<TDelegate, 'findUnique'>>(
    args: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'findUnique'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'findUnique'>>;
};

type FindUniqueOrThrowDelegate<TDelegate> = {
  findUniqueOrThrow<TArgs extends Prisma.Args<TDelegate, 'findUniqueOrThrow'>>(
    args: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'findUniqueOrThrow'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'findUniqueOrThrow'>>;
};

type FindFirstDelegate<TDelegate> = {
  findFirst<TArgs extends Prisma.Args<TDelegate, 'findFirst'>>(
    args?: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'findFirst'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'findFirst'>>;
};

type FindFirstOrThrowDelegate<TDelegate> = {
  findFirstOrThrow<TArgs extends Prisma.Args<TDelegate, 'findFirstOrThrow'>>(
    args?: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'findFirstOrThrow'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'findFirstOrThrow'>>;
};

type FindManyDelegate<TDelegate> = {
  findMany<TArgs extends Prisma.Args<TDelegate, 'findMany'>>(
    args?: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'findMany'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'findMany'>>;
};

type CreateDelegate<TDelegate> = {
  create<TArgs extends Prisma.Args<TDelegate, 'create'>>(
    args: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'create'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'create'>>;
};

type CreateManyDelegate<TDelegate> = {
  createMany<TArgs extends Prisma.Args<TDelegate, 'createMany'>>(
    args?: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'createMany'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'createMany'>>;
};

type CreateManyAndReturnDelegate<TDelegate> = {
  createManyAndReturn<TArgs extends Prisma.Args<TDelegate, 'createManyAndReturn'>>(
    args?: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'createManyAndReturn'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'createManyAndReturn'>>;
};

type UpdateDelegate<TDelegate> = {
  update<TArgs extends Prisma.Args<TDelegate, 'update'>>(
    args: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'update'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'update'>>;
};

type UpdateManyDelegate<TDelegate> = {
  updateMany<TArgs extends Prisma.Args<TDelegate, 'updateMany'>>(
    args: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'updateMany'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'updateMany'>>;
};

type UpdateManyAndReturnDelegate<TDelegate> = {
  updateManyAndReturn<TArgs extends Prisma.Args<TDelegate, 'updateManyAndReturn'>>(
    args: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'updateManyAndReturn'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'updateManyAndReturn'>>;
};

type UpsertDelegate<TDelegate> = {
  upsert<TArgs extends Prisma.Args<TDelegate, 'upsert'>>(
    args: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'upsert'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'upsert'>>;
};

type DeleteDelegate<TDelegate> = {
  delete<TArgs extends Prisma.Args<TDelegate, 'delete'>>(
    args: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'delete'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'delete'>>;
};

type DeleteManyDelegate<TDelegate> = {
  deleteMany<TArgs extends Prisma.Args<TDelegate, 'deleteMany'>>(
    args?: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'deleteMany'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'deleteMany'>>;
};

export type BaseRepositoryDelegate<TDelegate> = FindUniqueDelegate<TDelegate> &
  FindUniqueOrThrowDelegate<TDelegate> &
  FindFirstDelegate<TDelegate> &
  FindFirstOrThrowDelegate<TDelegate> &
  FindManyDelegate<TDelegate> &
  CreateDelegate<TDelegate> &
  CreateManyDelegate<TDelegate> &
  CreateManyAndReturnDelegate<TDelegate> &
  UpdateDelegate<TDelegate> &
  UpdateManyDelegate<TDelegate> &
  UpdateManyAndReturnDelegate<TDelegate> &
  UpsertDelegate<TDelegate> &
  DeleteDelegate<TDelegate> &
  DeleteManyDelegate<TDelegate>;

export abstract class BaseRepository<TDelegate extends BaseRepositoryDelegate<TDelegate>> {
  protected constructor(protected readonly delegate: TDelegate) {}

  findUnique<TArgs extends Prisma.Args<TDelegate, 'findUnique'>>(
    args: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'findUnique'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'findUnique'>> {
    return this.delegate.findUnique(args);
  }

  findUniqueOrThrow<TArgs extends Prisma.Args<TDelegate, 'findUniqueOrThrow'>>(
    args: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'findUniqueOrThrow'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'findUniqueOrThrow'>> {
    return this.delegate.findUniqueOrThrow(args);
  }

  findFirst<TArgs extends Prisma.Args<TDelegate, 'findFirst'>>(
    args?: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'findFirst'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'findFirst'>> {
    return this.delegate.findFirst(args);
  }

  findFirstOrThrow<TArgs extends Prisma.Args<TDelegate, 'findFirstOrThrow'>>(
    args?: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'findFirstOrThrow'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'findFirstOrThrow'>> {
    return this.delegate.findFirstOrThrow(args);
  }

  findMany<TArgs extends Prisma.Args<TDelegate, 'findMany'>>(
    args?: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'findMany'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'findMany'>> {
    return this.delegate.findMany(args);
  }

  create<TArgs extends Prisma.Args<TDelegate, 'create'>>(
    args: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'create'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'create'>> {
    return this.delegate.create(args);
  }

  createMany<TArgs extends Prisma.Args<TDelegate, 'createMany'>>(
    args?: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'createMany'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'createMany'>> {
    return this.delegate.createMany(args);
  }

  createManyAndReturn<TArgs extends Prisma.Args<TDelegate, 'createManyAndReturn'>>(
    args?: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'createManyAndReturn'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'createManyAndReturn'>> {
    return this.delegate.createManyAndReturn(args);
  }

  update<TArgs extends Prisma.Args<TDelegate, 'update'>>(
    args: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'update'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'update'>> {
    return this.delegate.update(args);
  }

  updateMany<TArgs extends Prisma.Args<TDelegate, 'updateMany'>>(
    args: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'updateMany'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'updateMany'>> {
    return this.delegate.updateMany(args);
  }

  updateManyAndReturn<TArgs extends Prisma.Args<TDelegate, 'updateManyAndReturn'>>(
    args: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'updateManyAndReturn'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'updateManyAndReturn'>> {
    return this.delegate.updateManyAndReturn(args);
  }

  upsert<TArgs extends Prisma.Args<TDelegate, 'upsert'>>(
    args: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'upsert'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'upsert'>> {
    return this.delegate.upsert(args);
  }

  delete<TArgs extends Prisma.Args<TDelegate, 'delete'>>(
    args: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'delete'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'delete'>> {
    return this.delegate.delete(args);
  }

  deleteMany<TArgs extends Prisma.Args<TDelegate, 'deleteMany'>>(
    args?: Prisma.SelectSubset<TArgs, Prisma.Args<TDelegate, 'deleteMany'>>,
  ): Prisma.PrismaPromise<Prisma.Result<TDelegate, TArgs, 'deleteMany'>> {
    return this.delegate.deleteMany(args);
  }
}
