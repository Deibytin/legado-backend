"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaTeamRepository = void 0;
const prismaClient_1 = require("../prisma/prismaClient");
class PrismaTeamRepository {
    async create(input) {
        return prismaClient_1.prisma.team.create({ data: input });
    }
    async findAll() {
        return prismaClient_1.prisma.team.findMany({
            orderBy: { createdAt: "desc" },
        });
    }
    async findById(id) {
        return prismaClient_1.prisma.team.findUnique({ where: { id } });
    }
    async update(id, input) {
        return prismaClient_1.prisma.team.update({
            where: { id },
            data: input,
        });
    }
    async delete(id) {
        await prismaClient_1.prisma.team.delete({ where: { id } });
    }
    async count() {
        return prismaClient_1.prisma.team.count();
    }
}
exports.PrismaTeamRepository = PrismaTeamRepository;
