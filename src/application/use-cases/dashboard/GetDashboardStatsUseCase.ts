import { PlayerRepository } from "../../../domain/repositories/PlayerRepository";
import { TeamRepository } from "../../../domain/repositories/TeamRepository";
import { UserRepository } from "../../../domain/repositories/UserRepository";

export interface DashboardStats {
  totalTeams: number;
  totalPlayers: number;
  totalCoaches: number;
}

export class GetDashboardStatsUseCase {
  constructor(
    private readonly teams: TeamRepository,
    private readonly players: PlayerRepository,
    private readonly users: UserRepository,
  ) {}

  async execute(): Promise<DashboardStats> {
    const [totalTeams, totalPlayers, totalCoaches] = await Promise.all([
      this.teams.count(),
      this.players.count(),
      this.users.countByRole("COACH"),
    ]);

    return { totalTeams, totalPlayers, totalCoaches };
  }
}
