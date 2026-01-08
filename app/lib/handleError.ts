import { NextResponse } from "next/server";
import { z } from "zod";

function handleError(message: string, error: unknown) {
  if (error instanceof z.ZodError) {
    message = error.issues[0].message;
  } else if (error instanceof Error && error.message) {
    message = error.message;
  }
  return NextResponse.json(
    {
      message,
      error,
    },
    {
      status: 400,
    }
  );
}

export default handleError;
