"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlayerController = void 0;
const PlayerUseCases_1 = require("../../application/use-cases/player/PlayerUseCases");
const PrismaPlayerRepository_1 = require("../../infrastructure/repositories/PrismaPlayerRepository");
const PrismaTeamRepository_1 = require("../../infrastructure/repositories/PrismaTeamRepository");
const playerRepository = new PrismaPlayerRepository_1.PrismaPlayerRepository();
const teamRepository = new PrismaTeamRepository_1.PrismaTeamRepository();
const listPlayers = new PlayerUseCases_1.ListPlayersUseCase(playerRepository);
const getPlayer = new PlayerUseCases_1.GetPlayerUseCase(playerRepository);
const createPlayer = new PlayerUseCases_1.CreatePlayerUseCase(playerRepository, teamRepository);
const updatePlayer = new PlayerUseCases_1.UpdatePlayerUseCase(playerRepository, teamRepository);
const deletePlayer = new PlayerUseCases_1.DeletePlayerUseCase(playerRepository);
class PlayerController {
    async index(req, res) {
        const result = await listPlayers.execute(req.query);
        res.status(200).json(result);
    }
    async show(req, res) {
        const player = await getPlayer.execute(req.params.id);
        res.status(200).json({ data: player });
    }
    async store(req, res) {
        const player = await createPlayer.execute(req.body);
        res.status(201).json({ data: player });
    }
    async update(req, res) {
        const player = await updatePlayer.execute(req.params.id, req.body);
        res.status(200).json({ data: player });
    }
    async destroy(req, res) {
        await deletePlayer.execute(req.params.id);
        res.status(204).send();
    }
}
exports.PlayerController = PlayerController;
