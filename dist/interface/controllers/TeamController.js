"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeamController = void 0;
const TeamUseCases_1 = require("../../application/use-cases/team/TeamUseCases");
const PrismaTeamRepository_1 = require("../../infrastructure/repositories/PrismaTeamRepository");
const PrismaUserRepository_1 = require("../../infrastructure/repositories/PrismaUserRepository");
const teamRepository = new PrismaTeamRepository_1.PrismaTeamRepository();
const userRepository = new PrismaUserRepository_1.PrismaUserRepository();
const listTeams = new TeamUseCases_1.ListTeamsUseCase(teamRepository);
const getTeam = new TeamUseCases_1.GetTeamUseCase(teamRepository);
const createTeam = new TeamUseCases_1.CreateTeamUseCase(teamRepository, userRepository);
const updateTeam = new TeamUseCases_1.UpdateTeamUseCase(teamRepository, userRepository);
const deleteTeam = new TeamUseCases_1.DeleteTeamUseCase(teamRepository);
class TeamController {
    async index(_req, res) {
        const teams = await listTeams.execute();
        res.status(200).json({ data: teams });
    }
    async show(req, res) {
        const team = await getTeam.execute(req.params.id);
        res.status(200).json({ data: team });
    }
    async store(req, res) {
        const team = await createTeam.execute(req.body);
        res.status(201).json({ data: team });
    }
    async update(req, res) {
        const team = await updateTeam.execute(req.params.id, req.body);
        res.status(200).json({ data: team });
    }
    async destroy(req, res) {
        await deleteTeam.execute(req.params.id);
        res.status(204).send();
    }
}
exports.TeamController = TeamController;
