"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeletePlayerUseCase = exports.UpdatePlayerUseCase = exports.CreatePlayerUseCase = exports.GetPlayerUseCase = exports.ListRecentPlayersUseCase = exports.ListPlayersUseCase = void 0;
const AppError_1 = require("../../errors/AppError");
class ListPlayersUseCase {
    players;
    constructor(players) {
        this.players = players;
    }
    execute(input) {
        return this.players.findAll(input);
    }
}
exports.ListPlayersUseCase = ListPlayersUseCase;
class ListRecentPlayersUseCase {
    players;
    constructor(players) {
        this.players = players;
    }
    execute(limit = 5) {
        return this.players.findRecent(limit);
    }
}
exports.ListRecentPlayersUseCase = ListRecentPlayersUseCase;
class GetPlayerUseCase {
    players;
    constructor(players) {
        this.players = players;
    }
    async execute(id) {
        const player = await this.players.findById(id);
        if (!player) {
            throw new AppError_1.AppError("Player not found", 404);
        }
        return player;
    }
}
exports.GetPlayerUseCase = GetPlayerUseCase;
class CreatePlayerUseCase {
    players;
    teams;
    constructor(players, teams) {
        this.players = players;
        this.teams = teams;
    }
    async execute(input) {
        const team = await this.teams.findById(input.teamId);
        if (!team) {
            throw new AppError_1.AppError("Team not found", 400);
        }
        return this.players.create(input);
    }
}
exports.CreatePlayerUseCase = CreatePlayerUseCase;
class UpdatePlayerUseCase {
    players;
    teams;
    constructor(players, teams) {
        this.players = players;
        this.teams = teams;
    }
    async execute(id, input) {
        const player = await this.players.findById(id);
        if (!player) {
            throw new AppError_1.AppError("Player not found", 404);
        }
        if (input.teamId) {
            const team = await this.teams.findById(input.teamId);
            if (!team) {
                throw new AppError_1.AppError("Team not found", 400);
            }
        }
        return this.players.update(id, input);
    }
}
exports.UpdatePlayerUseCase = UpdatePlayerUseCase;
class DeletePlayerUseCase {
    players;
    constructor(players) {
        this.players = players;
    }
    async execute(id) {
        const player = await this.players.findById(id);
        if (!player) {
            throw new AppError_1.AppError("Player not found", 404);
        }
        await this.players.delete(id);
    }
}
exports.DeletePlayerUseCase = DeletePlayerUseCase;
