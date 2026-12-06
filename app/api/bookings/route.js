
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Booking from "@/server/models/Booking";
import Counter from "@/server/models/Counter";
import { verifyAuth } from "@/server/middleware/auth";

export async function POST(request) {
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
        { success: false, message: "Only customers can create bookings" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { serviceId, area, scheduledFor, quotedPrice } = body;

    if (!serviceId || !area || !scheduledFor || quotedPrice === undefined) {
      return NextResponse.json(
        { success: false, message: "Please provide all booking details" },
        { status: 400 }
      );
    }

    const date = new Date(scheduledFor);
    const price = Number(quotedPrice);

    if (Number.isNaN(date.getTime()) || date <= new Date()) {
      return NextResponse.json(
        { success: false, message: "Please select a valid future date and time" },
        { status: 400 }
      );
    }

    if (!Number.isFinite(price) || price < 0) {
      return NextResponse.json(
        { success: false, message: "Invalid booking price" },
        { status: 400 }
      );
    }

    await connectDB();

    const counter = await Counter.findOneAndUpdate(
      { name: "booking" },
      {
        $inc: { seq: 1 },
        $setOnInsert: { name: "booking" },
      },
      {
        new: true,
        upsert: true,
      }
    );

    const trackingNumber = `SH-2026-${String(counter.seq).padStart(4, "0")}`;

    const booking = await Booking.create({
      trackingNumber,
      customerId: auth.user.id,
      serviceId: String(serviceId),
      area: area.trim(),
      scheduledFor: date,
      quotedPrice: price,
      status: "Requested",
      statusHistory: [
        {
          status: "Requested",
          changedBy: auth.user.id,
          changedAt: new Date(),
          note: "Booking created by customer",
        },
      ],
    });

    return NextResponse.json(
      {
        success: true,
        message: "Booking created successfully",
        booking,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create booking error:", error);

    return NextResponse.json(
      { success: false, message: error.message || "Booking creation failed" },
      { status: 500 }
    );
  }
}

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

    let filter = {};

    if (auth.user.role === "customer") {
      filter = { customerId: auth.user.id };
    } else if (auth.user.role === "provider") {
      filter = {
        $or: [
          { providerId: auth.user.id },
          { providerId: null, status: "Requested" },
        ],
      };
    } else if (auth.user.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Access denied" },
        { status: 403 }
      );
    }

    const bookings = await Booking.find(filter)
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error("Get bookings error:", error);

    return NextResponse.json(
      { success: false, message: error.message || "Unable to fetch bookings" },
      { status: 500 }
    );
  }
}
