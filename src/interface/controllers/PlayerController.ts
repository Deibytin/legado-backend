import { Request, Response } from "express";
import {
  CreatePlayerUseCase,
  DeletePlayerUseCase,
  GetPlayerUseCase,
  ListPlayersUseCase,
  UpdatePlayerUseCase,
} from "../../application/use-cases/player/PlayerUseCases";
import {
  CreatePlayerDTO,
  PlayerQueryDTO,
  UpdatePlayerDTO,
} from "../../application/dto/player.dto";
import { PrismaPlayerRepository } from "../../infrastructure/repositories/PrismaPlayerRepository";
import { PrismaTeamRepository } from "../../infrastructure/repositories/PrismaTeamRepository";

const playerRepository = new PrismaPlayerRepository();
const teamRepository = new PrismaTeamRepository();

const listPlayers = new ListPlayersUseCase(playerRepository);
const getPlayer = new GetPlayerUseCase(playerRepository);
const createPlayer = new CreatePlayerUseCase(playerRepository, teamRepository);
const updatePlayer = new UpdatePlayerUseCase(playerRepository, teamRepository);
const deletePlayer = new DeletePlayerUseCase(playerRepository);

export class PlayerController {
  async index(req: Request, res: Response): Promise<void> {
    const result = await listPlayers.execute(req.query as unknown as PlayerQueryDTO);
    res.status(200).json(result);
  }

  async show(req: Request, res: Response): Promise<void> {
    const player = await getPlayer.execute(req.params.id);
    res.status(200).json({ data: player });
  }

  async store(req: Request, res: Response): Promise<void> {
    const player = await createPlayer.execute(req.body as CreatePlayerDTO);
    res.status(201).json({ data: player });
  }

  async update(req: Request, res: Response): Promise<void> {
    const player = await updatePlayer.execute(req.params.id, req.body as UpdatePlayerDTO);
    res.status(200).json({ data: player });
  }

  async destroy(req: Request, res: Response): Promise<void> {
    await deletePlayer.execute(req.params.id);
    res.status(204).send();
  }
}
