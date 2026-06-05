import { Player } from "../../../domain/entities/Player";
import {
  PaginatedPlayersResult,
  PlayerRepository,
} from "../../../domain/repositories/PlayerRepository";
import { TeamRepository } from "../../../domain/repositories/TeamRepository";
import { CreatePlayerDTO, PlayerQueryDTO, UpdatePlayerDTO } from "../../dto/player.dto";
import { AppError } from "../../errors/AppError";

export class ListPlayersUseCase {
  constructor(private readonly players: PlayerRepository) {}

  execute(input: PlayerQueryDTO): Promise<PaginatedPlayersResult> {
    return this.players.findAll(input);
  }
}

export class ListRecentPlayersUseCase {
  constructor(private readonly players: PlayerRepository) {}

  execute(limit = 5): Promise<Player[]> {
    return this.players.findRecent(limit);
  }
}

export class GetPlayerUseCase {
  constructor(private readonly players: PlayerRepository) {}

  async execute(id: string): Promise<Player> {
    const player = await this.players.findById(id);

    if (!player) {
      throw new AppError(`Player with id "${id}" not found`, 404);
    }

    return player;
  }
}

export class CreatePlayerUseCase {
  constructor(
    private readonly players: PlayerRepository,
    private readonly teams: TeamRepository,
  ) {}

  async execute(input: CreatePlayerDTO): Promise<Player> {
    const team = await this.teams.findById(input.teamId);

    if (!team) {
      throw new AppError(`Team with id "${input.teamId}" not found`, 400);
    }

    const numberTaken = await this.players.findByTeamAndNumber(input.teamId, input.number);

    if (numberTaken) {
      throw new AppError(
        `Jersey number ${input.number} is already taken in team "${team.name}"`,
        409,
      );
    }

    return this.players.create(input);
  }
}

export class UpdatePlayerUseCase {
  constructor(
    private readonly players: PlayerRepository,
    private readonly teams: TeamRepository,
  ) {}

  async execute(id: string, input: UpdatePlayerDTO): Promise<Player> {
    const player = await this.players.findById(id);

    if (!player) {
      throw new AppError(`Player with id "${id}" not found`, 404);
    }

    const targetTeamId = input.teamId ?? player.teamId;

    if (input.teamId) {
      const team = await this.teams.findById(input.teamId);

      if (!team) {
        throw new AppError(`Team with id "${input.teamId}" not found`, 400);
      }
    }

    if (input.number !== undefined) {
      const numberTaken = await this.players.findByTeamAndNumber(targetTeamId, input.number);

      if (numberTaken && numberTaken.id !== id) {
        const team = await this.teams.findById(targetTeamId);
        throw new AppError(
          `Jersey number ${input.number} is already taken in team "${team?.name ?? targetTeamId}"`,
          409,
        );
      }
    }

    return this.players.update(id, input);
  }
}

export class DeletePlayerUseCase {
  constructor(private readonly players: PlayerRepository) {}

  async execute(id: string): Promise<void> {
    const player = await this.players.findById(id);

    if (!player) {
      throw new AppError(`Player with id "${id}" not found`, 404);
    }

    await this.players.delete(id);
  }
}
