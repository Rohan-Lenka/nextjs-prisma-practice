import { z } from "zod";

export const insertUserSchema = z.object({
  name: z.string().min(1, { message: "name can not be empty" }),
  email: z.email({ message: "invalid email" }),
  role: z.enum(["END_USER", "ADMIN"], { message: "invalid role" }),
  gender: z.enum(["MALE", "FEMALE"], { message: "invalid gender" }),
});
