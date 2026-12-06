
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/db";
import Booking from "@/server/models/Booking";
import Wallet from "@/server/models/Wallet";
import Payment from "@/server/models/Payment";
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

    const payments = await Payment.find({
      customerId: auth.user.id,
    })
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({
      success: true,
      payments,
    });
  } catch (error) {
    console.error("PAYMENT HISTORY ERROR:", error);

    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  let session;

  try {
    const auth = await verifyAuth(request);

    if (auth.error) {
      return NextResponse.json(
        { success: false, message: auth.error },
        { status: auth.status }
      );
    }

    if (auth.user.role !== "customer") {
      return NextResponse.json(
        { success: false, message: "Only customers can pay" },
        { status: 403 }
      );
    }

    const { bookingId } = await request.json();

    if (!mongoose.isValidObjectId(bookingId)) {
      return NextResponse.json(
        { success: false, message: "Invalid booking ID" },
        { status: 400 }
      );
    }

    await connectDB();

    const booking = await Booking.findOne({
      _id: bookingId,
      customerId: auth.user.id,
    });

    if (!booking) {
      return NextResponse.json(
        { success: false, message: "Booking not found" },
        { status: 404 }
      );
    }

    const existing = await Payment.findOne({ bookingId });

    if (existing) {
      return NextResponse.json({
        success: true,
        message: "Already paid",
        payment: existing,
      });
    }

    if (booking.status === "Cancelled") {
      return NextResponse.json(
        { success: false, message: "Cancelled booking cannot be paid" },
        { status: 400 }
      );
    }

    const amount = Number(booking.quotedPrice);

    if (!Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json(
        { success: false, message: "Invalid payment amount" },
        { status: 400 }
      );
    }

    session = await mongoose.startSession();

    let payment;

    await session.withTransaction(async () => {
      await Wallet.updateOne(
        { userId: auth.user.id },
        { $setOnInsert: { balance: 10000 } },
        { upsert: true, session }
      );

      const wallet = await Wallet.findOneAndUpdate(
        {
          userId: auth.user.id,
          balance: { $gte: amount },
        },
        { $inc: { balance: -amount } },
        { new: true, session }
      );

      if (!wallet) {
        throw new Error("INSUFFICIENT_BALANCE");
      }

      const transactionId =
        "SH-PAY-" + new mongoose.Types.ObjectId().toString();

      const created = await Payment.create(
        [{
          bookingId: booking._id,
          customerId: auth.user.id,
          amount,
          transactionId,
          status: "Paid",
        }],
        { session }
      );

      payment = created[0];
    });

    return NextResponse.json({
      success: true,
      message: "Payment successful",
      payment,
      receipt: {
        transactionId: payment.transactionId,
        amount: payment.amount,
        status: payment.status,
        date: payment.createdAt,
      },
    });
  } catch (error) {
    console.error("PAYMENT ERROR:", error);

    if (error.message === "INSUFFICIENT_BALANCE") {
      return NextResponse.json(
        { success: false, message: "Insufficient wallet balance" },
        { status: 400 }
      );
    }

    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, message: "Payment already exists. Check payment history." },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  } finally {
    if (session) await session.endSession();
  }
}
