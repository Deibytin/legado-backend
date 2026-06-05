import { z } from "zod";

const currentYear = new Date().getFullYear();

export const teamParamsSchema = z.object({
  params: z.object({
    id: z.string().uuid("Team id must be a valid UUID"),
  }),
});

export const createTeamSchema = z.object({
  body: z.object({
    name: z
      .string()
      .trim()
      .min(2, "Team name must contain at least 2 characters")
      .max(100, "Team name must not exceed 100 characters"),
    city: z
      .string()
      .trim()
      .min(2, "City must contain at least 2 characters")
      .max(100, "City must not exceed 100 characters")
      .optional()
      .nullable(),
    founded: z
      .number()
      .int("Founded year must be an integer")
      .min(1800, "Founded year must be 1800 or later")
      .max(currentYear, `Founded year must not exceed ${currentYear}`)
      .optional()
      .nullable(),
    coachId: z.string().uuid("Coach id must be a valid UUID"),
  }),
});

export const updateTeamSchema = teamParamsSchema.extend({
  body: z
    .object({
      name: z
        .string()
        .trim()
        .min(2, "Team name must contain at least 2 characters")
        .max(100, "Team name must not exceed 100 characters")
        .optional(),
      city: z
        .string()
        .trim()
        .min(2, "City must contain at least 2 characters")
        .max(100, "City must not exceed 100 characters")
        .optional()
        .nullable(),
      founded: z
        .number()
        .int("Founded year must be an integer")
        .min(1800, "Founded year must be 1800 or later")
        .max(currentYear, `Founded year must not exceed ${currentYear}`)
        .optional()
        .nullable(),
      coachId: z.string().uuid("Coach id must be a valid UUID").optional(),
    })
    .refine((value) => Object.keys(value).length > 0, "At least one field is required"),
});

export type CreateTeamDTO = z.infer<typeof createTeamSchema>["body"];
export type UpdateTeamDTO = z.infer<typeof updateTeamSchema>["body"];
