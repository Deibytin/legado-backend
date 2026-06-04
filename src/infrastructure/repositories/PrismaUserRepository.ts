import { Role, User } from "../../domain/entities/User";
import {
  CreateUserInput,
  UserRepository,
} from "../../domain/repositories/UserRepository";
import { prisma } from "../prisma/prismaClient";

export class PrismaUserRepository implements UserRepository {
  async create(input: CreateUserInput): Promise<User> {
    return prisma.user.create({ data: input }) as Promise<User>;
  }

  async findByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { email } }) as Promise<User | null>;
  }

  async findById(id: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { id } }) as Promise<User | null>;
  }

  async countByRole(role: Role): Promise<number> {
    return prisma.user.count({ where: { role } });
  }
}
