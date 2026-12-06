
import { NextResponse } from "next/server";
import { verifyAuth } from "@/server/middleware/auth";

export async function GET(request) {
  const result = verifyAuth(request);

  if (result.error) {
    return NextResponse.json(
      { success: false, message: result.error },
      { status: result.status }
    );
  }

  return NextResponse.json({
    success: true,
    user: result.user,
  });
}
