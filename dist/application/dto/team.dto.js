"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateTeamSchema = exports.createTeamSchema = exports.teamParamsSchema = void 0;
const zod_1 = require("zod");
exports.teamParamsSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().uuid("Team id must be a valid UUID"),
    }),
});
exports.createTeamSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(2, "Team name must contain at least 2 characters"),
        coachId: zod_1.z.string().uuid("Coach id must be a valid UUID"),
    }),
});
exports.updateTeamSchema = exports.teamParamsSchema.extend({
    body: zod_1.z
        .object({
        name: zod_1.z.string().min(2, "Team name must contain at least 2 characters").optional(),
        coachId: zod_1.z.string().uuid("Coach id must be a valid UUID").optional(),
    })
        .refine((value) => Object.keys(value).length > 0, "At least one field is required"),
});
