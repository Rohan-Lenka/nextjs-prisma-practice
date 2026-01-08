import { z } from "zod";

export const insertTodoSchema = z.object({
  title: z.string().min(1, { message: "title can not be empty" }),
  userId: z.string().min(1, { message: "userId is required" }),
  categoryId: z.string().min(1, { message: "categoryId is required" }),
});

export const updateTodoSchema = insertTodoSchema
  .omit({ userId: true, categoryId: true });
