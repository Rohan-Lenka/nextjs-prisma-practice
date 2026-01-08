import { z } from "zod";

export const insertCategorySchema = z.object({
  name: z.enum(["HOME", "WORK", "PERSONAL"], { message: "invalid name" }),
  tags: z.array(z.string(), { message: "invalid tags" }),
});
