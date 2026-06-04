import { Request, Response } from "express";
import { GetDashboardStatsUseCase } from "../../application/use-cases/dashboard/GetDashboardStatsUseCase";
import { ListRecentPlayersUseCase } from "../../application/use-cases/player/PlayerUseCases";
import { PrismaPlayerRepository } from "../../infrastructure/repositories/PrismaPlayerRepository";
import { PrismaTeamRepository } from "../../infrastructure/repositories/PrismaTeamRepository";
import { PrismaUserRepository } from "../../infrastructure/repositories/PrismaUserRepository";

const teamRepository = new PrismaTeamRepository();
const playerRepository = new PrismaPlayerRepository();
const userRepository = new PrismaUserRepository();

const getStats = new GetDashboardStatsUseCase(teamRepository, playerRepository, userRepository);
const listRecentPlayers = new ListRecentPlayersUseCase(playerRepository);

export class DashboardController {
  async index(_req: Request, res: Response): Promise<void> {
    const [stats, recentPlayers] = await Promise.all([
      getStats.execute(),
      listRecentPlayers.execute(5),
    ]);

    res.status(200).json({
      data: {
        ...stats,
        recentPlayers,
      },
    });
  }
}
