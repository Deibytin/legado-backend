import { z } from "zod";

export const teamParamsSchema = z.object({
  params: z.object({
    id: z.string().uuid("Team id must be a valid UUID"),
  }),
});

export const createTeamSchema = z.object({
  body: z.object({
    name: z.string().min(2, "Team name must contain at least 2 characters"),
    coachId: z.string().uuid("Coach id must be a valid UUID"),
  }),
});

export const updateTeamSchema = teamParamsSchema.extend({
  body: z
    .object({
      name: z.string().min(2, "Team name must contain at least 2 characters").optional(),
      coachId: z.string().uuid("Coach id must be a valid UUID").optional(),
    })
    .refine((value) => Object.keys(value).length > 0, "At least one field is required"),
});

export type CreateTeamDTO = z.infer<typeof createTeamSchema>["body"];
export type UpdateTeamDTO = z.infer<typeof updateTeamSchema>["body"];
