import { z } from "zod";

const isoDate = z.coerce.date({
  invalid_type_error: "Birth date must be a valid date",
});

export const playerParamsSchema = z.object({
  params: z.object({
    id: z.string().uuid("Player id must be a valid UUID"),
  }),
});

export const playerQuerySchema = z.object({
  query: z.object({
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().max(100).default(10),
  }),
});

export const createPlayerSchema = z.object({
  body: z.object({
    name: z.string().min(2, "Player name must contain at least 2 characters"),
    position: z.string().min(2, "Position must contain at least 2 characters"),
    birthDate: isoDate,
    teamId: z.string().uuid("Team id must be a valid UUID"),
  }),
});

export const updatePlayerSchema = playerParamsSchema.extend({
  body: z
    .object({
      name: z.string().min(2, "Player name must contain at least 2 characters").optional(),
      position: z.string().min(2, "Position must contain at least 2 characters").optional(),
      birthDate: isoDate.optional(),
      teamId: z.string().uuid("Team id must be a valid UUID").optional(),
    })
    .refine((value) => Object.keys(value).length > 0, "At least one field is required"),
});

export type CreatePlayerDTO = z.infer<typeof createPlayerSchema>["body"];
export type UpdatePlayerDTO = z.infer<typeof updatePlayerSchema>["body"];
export type PlayerQueryDTO = z.infer<typeof playerQuerySchema>["query"];
