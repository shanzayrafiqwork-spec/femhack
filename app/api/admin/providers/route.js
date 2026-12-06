
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/server/models/User";
import { verifyAuth } from "@/server/middleware/auth";

export async function GET(request) {
  try {
    const auth = await verifyAuth(request);

    if (auth.error) {
      return NextResponse.json(
        { success: false, message: auth.error },
        { status: auth.status }
      );
    }

    if (auth.user.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Admin access required" },
        { status: 403 }
      );
    }

    await connectDB();

    const providers = await User.find({ role: "provider" })
      .select("-password")
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({ success: true, providers });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

export async function PATCH(request) {
  try {
    const auth = await verifyAuth(request);

    if (auth.error) {
      return NextResponse.json(
        { success: false, message: auth.error },
        { status: auth.status }
      );
    }

    if (auth.user.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Admin access required" },
        { status: 403 }
      );
    }

    const { providerId, isVerified } = await request.json();

    if (!providerId || typeof isVerified !== "boolean") {
      return NextResponse.json(
        { success: false, message: "Invalid provider details" },
        { status: 400 }
      );
    }

    await connectDB();

    const provider = await User.findOneAndUpdate(
      { _id: providerId, role: "provider" },
      { $set: { isVerified } },
      { new: true }
    ).select("-password");

    if (!provider) {
      return NextResponse.json(
        { success: false, message: "Provider not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: isVerified ? "Provider verified" : "Verification removed",
      provider,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
