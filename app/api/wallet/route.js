
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Wallet from "@/server/models/Wallet";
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

    await connectDB();

    const wallet = await Wallet.findOneAndUpdate(
      { userId: auth.user.id },
      { $setOnInsert: { balance: 10000 } },
      { new: true, upsert: true }
    );

    return NextResponse.json({
      success: true,
      balance: wallet.balance,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
