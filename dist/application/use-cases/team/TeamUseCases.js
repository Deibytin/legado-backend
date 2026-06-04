"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleteTeamUseCase = exports.UpdateTeamUseCase = exports.CreateTeamUseCase = exports.GetTeamUseCase = exports.ListTeamsUseCase = void 0;
const AppError_1 = require("../../errors/AppError");
class ListTeamsUseCase {
    teams;
    constructor(teams) {
        this.teams = teams;
    }
    execute() {
        return this.teams.findAll();
    }
}
exports.ListTeamsUseCase = ListTeamsUseCase;
class GetTeamUseCase {
    teams;
    constructor(teams) {
        this.teams = teams;
    }
    async execute(id) {
        const team = await this.teams.findById(id);
        if (!team) {
            throw new AppError_1.AppError("Team not found", 404);
        }
        return team;
    }
}
exports.GetTeamUseCase = GetTeamUseCase;
class CreateTeamUseCase {
    teams;
    users;
    constructor(teams, users) {
        this.teams = teams;
        this.users = users;
    }
    async execute(input) {
        const coach = await this.users.findById(input.coachId);
        if (!coach || (coach.role !== "COACH" && coach.role !== "ADMIN")) {
            throw new AppError_1.AppError("Coach must exist and have COACH or ADMIN role", 400);
        }
        return this.teams.create(input);
    }
}
exports.CreateTeamUseCase = CreateTeamUseCase;
class UpdateTeamUseCase {
    teams;
    users;
    constructor(teams, users) {
        this.teams = teams;
        this.users = users;
    }
    async execute(id, input) {
        const team = await this.teams.findById(id);
        if (!team) {
            throw new AppError_1.AppError("Team not found", 404);
        }
        if (input.coachId) {
            const coach = await this.users.findById(input.coachId);
            if (!coach || (coach.role !== "COACH" && coach.role !== "ADMIN")) {
                throw new AppError_1.AppError("Coach must exist and have COACH or ADMIN role", 400);
            }
        }
        return this.teams.update(id, input);
    }
}
exports.UpdateTeamUseCase = UpdateTeamUseCase;
class DeleteTeamUseCase {
    teams;
    constructor(teams) {
        this.teams = teams;
    }
    async execute(id) {
        const team = await this.teams.findById(id);
        if (!team) {
            throw new AppError_1.AppError("Team not found", 404);
        }
        await this.teams.delete(id);
    }
}
exports.DeleteTeamUseCase = DeleteTeamUseCase;
