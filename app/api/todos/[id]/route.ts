import handleError from "@/app/lib/handleError";
import prisma from "@/app/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { updateTodoSchema } from "../zodSchema";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const data = await req.json();
    const parsedData = updateTodoSchema.parse(data);
    const updatedTodo = await prisma.todo.update({
      where: {
        id,
      },
      data: parsedData,
      // populate every fields
    });
    return NextResponse.json({
      message: "todo updated successfully",
      todo: updatedTodo,
    });
  } catch (error) {
    return handleError("todo could not be updated", error);
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const deletedTodo = await prisma.todo.delete({
      where: {
        id,
      },
    });
    return NextResponse.json({
      message: "todo deleted successfully",
      todo: deletedTodo,
    });
  } catch (error) {
    return handleError("todo could not be deleted", error);
  }
}
