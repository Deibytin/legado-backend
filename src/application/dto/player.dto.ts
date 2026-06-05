import { z } from "zod";

const isoDate = z.coerce
  .date({
    invalid_type_error: "Birth date must be a valid date",
  })
  .refine((date) => date <= new Date(), {
    message: "Birth date cannot be in the future",
  })
  .refine((date) => date.getFullYear() >= 1900, {
    message: "Birth date must be after 1900",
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
    name: z
      .string()
      .trim()
      .min(2, "Player name must contain at least 2 characters")
      .max(100, "Player name must not exceed 100 characters"),
    position: z
      .string()
      .trim()
      .min(2, "Position must contain at least 2 characters")
      .max(50, "Position must not exceed 50 characters"),
    number: z
      .number()
      .int("Jersey number must be an integer")
      .min(1, "Jersey number must be at least 1")
      .max(99, "Jersey number must not exceed 99")
      .optional()
      .nullable(),
    nationality: z
      .string()
      .trim()
      .min(2, "Nationality must contain at least 2 characters")
      .max(60, "Nationality must not exceed 60 characters")
      .optional()
      .nullable(),
    birthDate: isoDate,
    teamId: z.string().uuid("Team id must be a valid UUID"),
  }),
});

export const updatePlayerSchema = playerParamsSchema.extend({
  body: z
    .object({
      name: z
        .string()
        .trim()
        .min(2, "Player name must contain at least 2 characters")
        .max(100, "Player name must not exceed 100 characters")
        .optional(),
      position: z
        .string()
        .trim()
        .min(2, "Position must contain at least 2 characters")
        .max(50, "Position must not exceed 50 characters")
        .optional(),
      number: z
        .number()
        .int("Jersey number must be an integer")
        .min(1, "Jersey number must be at least 1")
        .max(99, "Jersey number must not exceed 99")
        .optional()
        .nullable(),
      nationality: z
        .string()
        .trim()
        .min(2, "Nationality must contain at least 2 characters")
        .max(60, "Nationality must not exceed 60 characters")
        .optional()
        .nullable(),
      birthDate: isoDate.optional(),
      teamId: z.string().uuid("Team id must be a valid UUID").optional(),
    })
    .refine((value) => Object.keys(value).length > 0, "At least one field is required"),
});

export type CreatePlayerDTO = z.infer<typeof createPlayerSchema>["body"];
export type UpdatePlayerDTO = z.infer<typeof updatePlayerSchema>["body"];
export type PlayerQueryDTO = z.infer<typeof playerQuerySchema>["query"];
