"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updatePlayerSchema = exports.createPlayerSchema = exports.playerQuerySchema = exports.playerParamsSchema = void 0;
const zod_1 = require("zod");
const isoDate = zod_1.z.coerce.date({
    invalid_type_error: "Birth date must be a valid date",
});
exports.playerParamsSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().uuid("Player id must be a valid UUID"),
    }),
});
exports.playerQuerySchema = zod_1.z.object({
    query: zod_1.z.object({
        page: zod_1.z.coerce.number().int().positive().default(1),
        limit: zod_1.z.coerce.number().int().positive().max(100).default(10),
    }),
});
exports.createPlayerSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(2, "Player name must contain at least 2 characters"),
        position: zod_1.z.string().min(2, "Position must contain at least 2 characters"),
        birthDate: isoDate,
        teamId: zod_1.z.string().uuid("Team id must be a valid UUID"),
    }),
});
exports.updatePlayerSchema = exports.playerParamsSchema.extend({
    body: zod_1.z
        .object({
        name: zod_1.z.string().min(2, "Player name must contain at least 2 characters").optional(),
        position: zod_1.z.string().min(2, "Position must contain at least 2 characters").optional(),
        birthDate: isoDate.optional(),
        teamId: zod_1.z.string().uuid("Team id must be a valid UUID").optional(),
    })
        .refine((value) => Object.keys(value).length > 0, "At least one field is required"),
});
