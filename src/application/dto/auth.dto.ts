import { z } from "zod";

export const registerSchema = z.object({
  body: z.object({
    name: z.string().min(2, "Name must contain at least 2 characters"),
    email: z.string().email("Email must be valid"),
    password: z.string().min(8, "Password must contain at least 8 characters"),
    role: z.enum(["ADMIN", "COACH", "PLAYER"]).default("PLAYER"),
  }),
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email("Email must be valid"),
    password: z.string().min(1, "Password is required"),
  }),
});

export type RegisterDTO = z.infer<typeof registerSchema>["body"];
export type LoginDTO = z.infer<typeof loginSchema>["body"];
