import { z } from "zod";

export const teamParamsSchema = z.object({
  params: z.object({
    id: z.string().uuid("Team id must be a valid UUID"),
  }),
});

export const teamQuerySchema = z.object({
  query: z.object({
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().max(100).default(10),
    city: z.string().optional(),
  }),
});

export const createTeamSchema = z.object({
  body: z.object({
    name: z
      .string()
      .min(2, "Team name must contain at least 2 characters")
      .max(100, "Team name must not exceed 100 characters"),
    city: z
      .string()
      .min(2, "City must contain at least 2 characters")
      .max(100, "City must not exceed 100 characters"),
    coach: z
      .string()
      .min(2, "Coach name must contain at least 2 characters")
      .max(100, "Coach name must not exceed 100 characters")
      .regex(
        /^[a-zA-ZÀ-ÿ\s'-]+$/,
        "Coach name must contain only letters, spaces, hyphens and apostrophes",
      ),
    coachId: z.string().uuid("Coach id must be a valid UUID"),
  }),
});

export const updateTeamSchema = teamParamsSchema.extend({
  body: z
    .object({
      name: z
        .string()
        .min(2, "Team name must contain at least 2 characters")
        .max(100, "Team name must not exceed 100 characters")
        .optional(),
      city: z
        .string()
        .min(2, "City must contain at least 2 characters")
        .max(100, "City must not exceed 100 characters")
        .optional(),
      coach: z
        .string()
        .min(2, "Coach name must contain at least 2 characters")
        .max(100, "Coach name must not exceed 100 characters")
        .regex(
          /^[a-zA-ZÀ-ÿ\s'-]+$/,
          "Coach name must contain only letters, spaces, hyphens and apostrophes",
        )
        .optional(),
      coachId: z.string().uuid("Coach id must be a valid UUID").optional(),
    })
    .refine((value) => Object.keys(value).length > 0, "At least one field is required"),
});

export type CreateTeamDTO = z.infer<typeof createTeamSchema>["body"];
export type UpdateTeamDTO = z.infer<typeof updateTeamSchema>["body"];
export type TeamQueryDTO = z.infer<typeof teamQuerySchema>["query"];
