import { Player } from "../../../domain/entities/Player";
import {
  PaginatedPlayersResult,
  PlayerRepository,
} from "../../../domain/repositories/PlayerRepository";
import { TeamRepository } from "../../../domain/repositories/TeamRepository";
import { CreatePlayerDTO, PlayerQueryDTO, UpdatePlayerDTO } from "../../dto/player.dto";
import { AppError } from "../../errors/AppError";

/** Maximum allowed player age in years. */
const MAX_PLAYER_AGE = 60;

/** Minimum allowed player age in years. */
const MIN_PLAYER_AGE = 10;

function validatePlayerAge(birthDate: Date): void {
  const now = new Date();
  const ageMs = now.getTime() - birthDate.getTime();
  const ageYears = ageMs / (1000 * 60 * 60 * 24 * 365.25);

  if (ageYears < MIN_PLAYER_AGE) {
    throw new AppError(
      `Player must be at least ${MIN_PLAYER_AGE} years old`,
      422,
    );
  }

  if (ageYears > MAX_PLAYER_AGE) {
    throw new AppError(
      `Player age cannot exceed ${MAX_PLAYER_AGE} years`,
      422,
    );
  }
}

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
      throw new AppError("Player not found", 404);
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
      throw new AppError("Team not found", 404);
    }

    validatePlayerAge(input.birthDate);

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
      throw new AppError("Player not found", 404);
    }

    if (input.teamId) {
      const team = await this.teams.findById(input.teamId);

      if (!team) {
        throw new AppError("Team not found", 404);
      }
    }

    if (input.birthDate) {
      validatePlayerAge(input.birthDate);
    }

    return this.players.update(id, input);
  }
}

export class DeletePlayerUseCase {
  constructor(private readonly players: PlayerRepository) {}

  async execute(id: string): Promise<void> {
    const player = await this.players.findById(id);

    if (!player) {
      throw new AppError("Player not found", 404);
    }

    await this.players.delete(id);
  }
}
