
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";

export function verifyAuth(request) {
  const token = request.cookies.get("sahulat_token")?.value;

  if (!token) {
    return { error: "Authentication required", status: 401 };
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return { user: decoded };
  } catch {
    return { error: "Invalid or expired token", status: 401 };
  }
}

export function allowRoles(user, roles = []) {
  if (!user || !roles.includes(user.role)) {
    return NextResponse.json(
      { success: false, message: "Access denied" },
      { status: 403 }
    );
  }

  return null;
}
