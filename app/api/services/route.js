
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import mongoose from "mongoose";

export async function GET() {
  try {
    await connectDB();

    const services = await mongoose.connection
      .collection("services")
      .find({})
      .toArray();

    return NextResponse.json({
      success: true,
      count: services.length,
      services,
    });
  } catch (error) {
    console.error("SERVICES API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
        errorCode: error.code || "UNKNOWN",
      },
      { status: 500 }
    );
  }
}
