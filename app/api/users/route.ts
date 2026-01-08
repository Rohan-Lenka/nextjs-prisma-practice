import prisma from "@/app/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { insertUserSchema } from "./zodSchema";
import handleError from "@/app/lib/handleError";

export async function GET(req: NextRequest) {
  // query params
  const searchParams = req.nextUrl.searchParams;
  const name = searchParams.get("name");
  const email = searchParams.get("email");
  const role = searchParams.get("role");
  const gender = searchParams.get("gender");
  const text = searchParams.get("text");
  const users = await prisma.user.findMany({
    where: {
      name: {
        contains: text ?? "",
        mode: "insensitive",
      },
    },
    orderBy: {
      createdAt: "desc",
    },
    select: {
      name: true,
      email: true,
      gender: true,
      createdAt: true,
    },
  });
  return NextResponse.json({ users });
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const parsedData = insertUserSchema.parse(data);
    const createdUser = await prisma.user.create({
      data: parsedData,
    });
    return NextResponse.json({
      message: "user created successfully",
      user: createdUser,
    });
  } catch (error: unknown) {
    return handleError("user could not be created", error)
  }
}
