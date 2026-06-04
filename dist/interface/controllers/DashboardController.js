"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardController = void 0;
const GetDashboardStatsUseCase_1 = require("../../application/use-cases/dashboard/GetDashboardStatsUseCase");
const PlayerUseCases_1 = require("../../application/use-cases/player/PlayerUseCases");
const PrismaPlayerRepository_1 = require("../../infrastructure/repositories/PrismaPlayerRepository");
const PrismaTeamRepository_1 = require("../../infrastructure/repositories/PrismaTeamRepository");
const PrismaUserRepository_1 = require("../../infrastructure/repositories/PrismaUserRepository");
const teamRepository = new PrismaTeamRepository_1.PrismaTeamRepository();
const playerRepository = new PrismaPlayerRepository_1.PrismaPlayerRepository();
const userRepository = new PrismaUserRepository_1.PrismaUserRepository();
const getStats = new GetDashboardStatsUseCase_1.GetDashboardStatsUseCase(teamRepository, playerRepository, userRepository);
const listRecentPlayers = new PlayerUseCases_1.ListRecentPlayersUseCase(playerRepository);
class DashboardController {
    async index(_req, res) {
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
exports.DashboardController = DashboardController;
