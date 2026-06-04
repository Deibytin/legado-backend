"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaPlayerRepository = void 0;
const prismaClient_1 = require("../prisma/prismaClient");
class PrismaPlayerRepository {
    async create(input) {
        return prismaClient_1.prisma.player.create({ data: input });
    }
    async findAll(input) {
        const skip = (input.page - 1) * input.limit;
        const [data, total] = await Promise.all([
            prismaClient_1.prisma.player.findMany({
                skip,
                take: input.limit,
                orderBy: { createdAt: "desc" },
            }),
            prismaClient_1.prisma.player.count(),
        ]);
        return {
            data,
            meta: {
                page: input.page,
                limit: input.limit,
                total,
                totalPages: Math.ceil(total / input.limit),
            },
        };
    }
    async findRecent(limit) {
        return prismaClient_1.prisma.player.findMany({
            take: limit,
            orderBy: { createdAt: "desc" },
        });
    }
    async findById(id) {
        return prismaClient_1.prisma.player.findUnique({ where: { id } });
    }
    async update(id, input) {
        return prismaClient_1.prisma.player.update({
            where: { id },
            data: input,
        });
    }
    async delete(id) {
        await prismaClient_1.prisma.player.delete({ where: { id } });
    }
    async count() {
        return prismaClient_1.prisma.player.count();
    }
}
exports.PrismaPlayerRepository = PrismaPlayerRepository;
