import { z } from "zod";

const VALID_POSITIONS = [
  "Goalkeeper",
  "Defender",
  "Midfielder",
  "Forward",
  "Center Back",
  "Full Back",
  "Wing Back",
  "Defensive Midfielder",
  "Central Midfielder",
  "Attacking Midfielder",
  "Winger",
  "Striker",
] as const;

const birthDateSchema = z.coerce
  .date({ invalid_type_error: "Birth date must be a valid date" })
  .refine(
    (date) => {
      const now = new Date();
      const minAge = new Date(now.getFullYear() - 15, now.getMonth(), now.getDate());
      const maxAge = new Date(now.getFullYear() - 60, now.getMonth(), now.getDate());
      return date <= minAge && date >= maxAge;
    },
    { message: "Player must be between 15 and 60 years old" },
  );

export const playerParamsSchema = z.object({
  params: z.object({
    id: z.string().uuid("Player id must be a valid UUID"),
  }),
});

export const playerQuerySchema = z.object({
  query: z.object({
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().max(100).default(10),
    teamId: z.string().uuid("Team id must be a valid UUID").optional(),
    position: z.string().optional(),
  }),
});

export const createPlayerSchema = z.object({
  body: z.object({
    name: z
      .string()
      .min(2, "Player name must contain at least 2 characters")
      .max(100, "Player name must not exceed 100 characters")
      .regex(/^[a-zA-ZÀ-ÿ\s'-]+$/, "Player name must contain only letters, spaces, hyphens and apostrophes"),
    number: z
      .number({ invalid_type_error: "Jersey number must be a number" })
      .int("Jersey number must be an integer")
      .min(1, "Jersey number must be between 1 and 99")
      .max(99, "Jersey number must be between 1 and 99"),
    position: z.enum(VALID_POSITIONS, {
      errorMap: () => ({
        message: `Position must be one of: ${VALID_POSITIONS.join(", ")}`,
      }),
    }),
    birthDate: birthDateSchema,
    teamId: z.string().uuid("Team id must be a valid UUID"),
  }),
});

export const updatePlayerSchema = playerParamsSchema.extend({
  body: z
    .object({
      name: z
        .string()
        .min(2, "Player name must contain at least 2 characters")
        .max(100, "Player name must not exceed 100 characters")
        .regex(/^[a-zA-ZÀ-ÿ\s'-]+$/, "Player name must contain only letters, spaces, hyphens and apostrophes")
        .optional(),
      number: z
        .number({ invalid_type_error: "Jersey number must be a number" })
        .int("Jersey number must be an integer")
        .min(1, "Jersey number must be between 1 and 99")
        .max(99, "Jersey number must be between 1 and 99")
        .optional(),
      position: z
        .enum(VALID_POSITIONS, {
          errorMap: () => ({
            message: `Position must be one of: ${VALID_POSITIONS.join(", ")}`,
          }),
        })
        .optional(),
      birthDate: birthDateSchema.optional(),
      teamId: z.string().uuid("Team id must be a valid UUID").optional(),
    })
    .refine((value) => Object.keys(value).length > 0, "At least one field is required"),
});

export type CreatePlayerDTO = z.infer<typeof createPlayerSchema>["body"];
export type UpdatePlayerDTO = z.infer<typeof updatePlayerSchema>["body"];
export type PlayerQueryDTO = z.infer<typeof playerQuerySchema>["query"];
export type ValidPosition = (typeof VALID_POSITIONS)[number];
