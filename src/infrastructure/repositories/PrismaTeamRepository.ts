import { Team } from "../../domain/entities/Team";
import {
  CreateTeamInput,
  TeamRepository,
  UpdateTeamInput,
} from "../../domain/repositories/TeamRepository";
import { prisma } from "../prisma/prismaClient";

export class PrismaTeamRepository implements TeamRepository {
  async create(input: CreateTeamInput): Promise<Team> {
    return prisma.team.create({ data: input });
  }

  async findAll(): Promise<Team[]> {
    return prisma.team.findMany({
      orderBy: { createdAt: "desc" },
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
