"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaUserRepository = void 0;
const prismaClient_1 = require("../prisma/prismaClient");
class PrismaUserRepository {
    async create(input) {
        return prismaClient_1.prisma.user.create({ data: input });
    }
    async findByEmail(email) {
        return prismaClient_1.prisma.user.findUnique({ where: { email } });
    }
    async findById(id) {
        return prismaClient_1.prisma.user.findUnique({ where: { id } });
    }
    async countByRole(role) {
        return prismaClient_1.prisma.user.count({ where: { role } });
    }
}
exports.PrismaUserRepository = PrismaUserRepository;
