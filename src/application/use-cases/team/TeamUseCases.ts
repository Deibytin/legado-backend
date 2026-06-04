import { Team } from "../../../domain/entities/Team";
import { TeamRepository } from "../../../domain/repositories/TeamRepository";
import { UserRepository } from "../../../domain/repositories/UserRepository";
import { CreateTeamDTO, UpdateTeamDTO } from "../../dto/team.dto";
import { AppError } from "../../errors/AppError";

export class ListTeamsUseCase {
  constructor(private readonly teams: TeamRepository) {}

  execute(): Promise<Team[]> {
    return this.teams.findAll();
  }
}

export class GetTeamUseCase {
  constructor(private readonly teams: TeamRepository) {}

  async execute(id: string): Promise<Team> {
    const team = await this.teams.findById(id);

    if (!team) {
      throw new AppError("Team not found", 404);
    }

    return team;
  }
}

export class CreateTeamUseCase {
  constructor(
    private readonly teams: TeamRepository,
    private readonly users: UserRepository,
  ) {}

  async execute(input: CreateTeamDTO): Promise<Team> {
    const coach = await this.users.findById(input.coachId);

    if (!coach || (coach.role !== "COACH" && coach.role !== "ADMIN")) {
      throw new AppError("Coach must exist and have COACH or ADMIN role", 400);
    }

    return this.teams.create(input);
  }
}

export class UpdateTeamUseCase {
  constructor(
    private readonly teams: TeamRepository,
    private readonly users: UserRepository,
  ) {}

  async execute(id: string, input: UpdateTeamDTO): Promise<Team> {
    const team = await this.teams.findById(id);

    if (!team) {
      throw new AppError("Team not found", 404);
    }

    if (input.coachId) {
      const coach = await this.users.findById(input.coachId);

      if (!coach || (coach.role !== "COACH" && coach.role !== "ADMIN")) {
        throw new AppError("Coach must exist and have COACH or ADMIN role", 400);
      }
    }

    return this.teams.update(id, input);
  }
}

export class DeleteTeamUseCase {
  constructor(private readonly teams: TeamRepository) {}

  async execute(id: string): Promise<void> {
    const team = await this.teams.findById(id);

    if (!team) {
      throw new AppError("Team not found", 404);
    }

    await this.teams.delete(id);
  }
}
