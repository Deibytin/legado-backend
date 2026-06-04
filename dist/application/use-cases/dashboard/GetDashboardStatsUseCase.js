"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetDashboardStatsUseCase = void 0;
class GetDashboardStatsUseCase {
    teams;
    players;
    users;
    constructor(teams, players, users) {
        this.teams = teams;
        this.players = players;
        this.users = users;
    }
    async execute() {
        const [totalTeams, totalPlayers, totalCoaches] = await Promise.all([
            this.teams.count(),
            this.players.count(),
            this.users.countByRole("COACH"),
        ]);
        return { totalTeams, totalPlayers, totalCoaches };
    }
}
exports.GetDashboardStatsUseCase = GetDashboardStatsUseCase;
