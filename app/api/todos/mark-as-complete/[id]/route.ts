import handleError from "@/app/lib/handleError";
import prisma from "@/app/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    console.log("here");
    const { id } = await params;
    const completedTodo = await prisma.todo.update({
      where: {
        id,
      },
      data: {
        completed: true,
      },
      // populate every fields
    });
    return NextResponse.json({ message: "todo marked as completed" });
  } catch (error) {
    return handleError("todo could not be completed", error);
  }
}
