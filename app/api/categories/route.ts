import { NextRequest, NextResponse } from "next/server";
import { insertCategorySchema } from "./zodSchema";
import handleError from "@/app/lib/handleError";
import prisma from "@/app/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const parsedData = insertCategorySchema.parse(data);
    const createdCategory = await prisma.category.create({
      data,
    });
    return NextResponse.json({
      message: "category created successfully",
      category: createdCategory,
    });
  } catch (error) {
    return handleError("category could not be created", error);
  }
}
