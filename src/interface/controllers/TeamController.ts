import { Request, Response } from "express";
import {
  CreateTeamUseCase,
  DeleteTeamUseCase,
  GetTeamUseCase,
  ListTeamsUseCase,
  UpdateTeamUseCase,
} from "../../application/use-cases/team/TeamUseCases";
import { CreateTeamDTO, TeamQueryDTO, UpdateTeamDTO } from "../../application/dto/team.dto";
import { PrismaTeamRepository } from "../../infrastructure/repositories/PrismaTeamRepository";
import { PrismaUserRepository } from "../../infrastructure/repositories/PrismaUserRepository";

const teamRepository = new PrismaTeamRepository();
const userRepository = new PrismaUserRepository();

const listTeams = new ListTeamsUseCase(teamRepository);
const getTeam = new GetTeamUseCase(teamRepository);
const createTeam = new CreateTeamUseCase(teamRepository, userRepository);
const updateTeam = new UpdateTeamUseCase(teamRepository, userRepository);
const deleteTeam = new DeleteTeamUseCase(teamRepository);

export class TeamController {
  async index(req: Request, res: Response): Promise<void> {
    const teams = await listTeams.execute(req.query as unknown as TeamQueryDTO);
    res.status(200).json({ data: teams });
  }

  async show(req: Request, res: Response): Promise<void> {
    const team = await getTeam.execute(req.params.id);
    res.status(200).json({ data: team });
  }

  async store(req: Request, res: Response): Promise<void> {
    const team = await createTeam.execute(req.body as CreateTeamDTO);
    res.status(201).json({ data: team });
  }

  async update(req: Request, res: Response): Promise<void> {
    const team = await updateTeam.execute(req.params.id, req.body as UpdateTeamDTO);
    res.status(200).json({ data: team });
  }

  async destroy(req: Request, res: Response): Promise<void> {
    await deleteTeam.execute(req.params.id);
    res.status(204).send();
  }
}
