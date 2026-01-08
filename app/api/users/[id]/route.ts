import prisma from "@/app/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  // params
  const { id } = await params;
  const foundUser = await prisma.user.findUnique({
    where: {
      id: id,
    },
  });
  return NextResponse.json({ user: foundUser });
}
