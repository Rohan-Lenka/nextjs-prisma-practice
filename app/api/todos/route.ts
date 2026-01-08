import prisma from "@/app/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { insertTodoSchema } from "./zodSchema";
import handleError from "@/app/lib/handleError";

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const userId = searchParams.get("userId");
    if (!userId) {
      throw new Error("userId missing or invalid");
    }
    const todos = await prisma.todo.findMany({
      where: {
        userId,
      },
      include: {
        user: {
          omit: {
            createdAt: true,
            updatedAt: true,
          },
        },
        category: {
          omit: {
            createdAt: true,
            updatedAt: true,
          },
        },
      },
    });
    return NextResponse.json({
      message: "todos fetched successfully",
      todos,
    });
  } catch (error: unknown) {
    return handleError("todos could not be fetched", error);
  }
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const parsedData = insertTodoSchema.parse(data);
    const createdTodo = await prisma.todo.create({
      data: parsedData,
    });
    return NextResponse.json({
      message: "todo created successfully",
      todo: createdTodo,
    });
  } catch (error: unknown) {
    return handleError("todo could not be created", error);
  }
}
