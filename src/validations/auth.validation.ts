import { z } from "zod";

export const registerSchema = z.object({
  userName: z.string().min(3),
  email: z.email("Invalid email format"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export type registerDTO = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: z.email("Invalid email format"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export type loginDTO = z.infer<typeof loginSchema>;
