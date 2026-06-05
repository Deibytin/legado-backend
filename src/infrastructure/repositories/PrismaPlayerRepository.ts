import { Player } from "../../domain/entities/Player";
import {
  CreatePlayerInput,
  PaginatedPlayersInput,
  PaginatedPlayersResult,
  PlayerRepository,
  UpdatePlayerInput,
} from "../../domain/repositories/PlayerRepository";
import { prisma } from "../prisma/prismaClient";

export class PrismaPlayerRepository implements PlayerRepository {
  async create(input: CreatePlayerInput): Promise<Player> {
    return prisma.player.create({ data: input });
  }

  async findAll(input: PaginatedPlayersInput): Promise<PaginatedPlayersResult> {
    const skip = (input.page - 1) * input.limit;

    const where = {
      ...(input.teamId ? { teamId: input.teamId } : {}),
      ...(input.position ? { position: input.position } : {}),
    };

    const [data, total] = await Promise.all([
      prisma.player.findMany({
        where,
        skip,
        take: input.limit,
        orderBy: { createdAt: "desc" },
      }),
      prisma.player.count({ where }),
    ]);

    return {
      data,
      meta: {
        page: input.page,
        limit: input.limit,
        total,
        totalPages: Math.ceil(total / input.limit),
      },
    };
  }

  async findRecent(limit: number): Promise<Player[]> {
    return prisma.player.findMany({
      take: limit,
      orderBy: { createdAt: "desc" },
    });
  }

  async findById(id: string): Promise<Player | null> {
    return prisma.player.findUnique({ where: { id } });
  }

  async findByTeamAndNumber(teamId: string, number: number): Promise<Player | null> {
    return prisma.player.findFirst({ where: { teamId, number } });
  }

  async update(id: string, input: UpdatePlayerInput): Promise<Player> {
    return prisma.player.update({
      where: { id },
      data: input,
    });
  }

  async delete(id: string): Promise<void> {
    await prisma.player.delete({ where: { id } });
  }

  async count(): Promise<number> {
    return prisma.player.count();
  }
}
