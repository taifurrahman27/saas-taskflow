import { z } from "zod";

export const createUserSchema = z.object({
  name: z.string().trim().min(3).max(50),
  age: z.int().min(13),
  email: z.email().max(50).toLowerCase(),
  phone: z.string().min(11).max(15),
});
