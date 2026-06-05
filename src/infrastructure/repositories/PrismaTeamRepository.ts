import { Team } from "../../domain/entities/Team";
import {
  CreateTeamInput,
  TeamQueryInput,
  TeamRepository,
  UpdateTeamInput,
} from "../../domain/repositories/TeamRepository";
import { prisma } from "../prisma/prismaClient";

export class PrismaTeamRepository implements TeamRepository {
  async create(input: CreateTeamInput): Promise<Team> {
    return prisma.team.create({ data: input });
  }

  async findAll(input?: TeamQueryInput): Promise<Team[]> {
    const where = {
      ...(input?.city ? { city: { contains: input.city, mode: "insensitive" as const } } : {}),
    };

    return prisma.team.findMany({
      where,
      orderBy: { createdAt: "desc" },
      ...(input?.limit ? { take: input.limit } : {}),
      ...(input?.page && input?.limit ? { skip: (input.page - 1) * input.limit } : {}),
    });
  }

  async findById(id: string): Promise<Team | null> {
    return prisma.team.findUnique({ where: { id } });
  }

  async update(id: string, input: UpdateTeamInput): Promise<Team> {
    return prisma.team.update({
      where: { id },
      data: input,
    });
  }

  async delete(id: string): Promise<void> {
    await prisma.team.delete({ where: { id } });
  }

  async count(): Promise<number> {
    return prisma.team.count();
  }
}
