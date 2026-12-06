
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Booking from "@/server/models/Booking";
import Notification from "@/server/models/Notification";
import { verifyAuth } from "@/server/middleware/auth";

const allowedStatuses = [
  "Accepted",
  "On the way",
  "In Progress",
  "Completed",
  "Cancelled",
];

const transitions = {
  Requested: ["Accepted", "Cancelled"],
  Accepted: ["On the way", "Cancelled"],
  "On the way": ["In Progress", "Cancelled"],
  "In Progress": ["Completed", "Cancelled"],
  Completed: [],
  Cancelled: [],
};

export async function PATCH(request, context) {
  try {
    const auth = await verifyAuth(request);

    if (auth.error) {
      return NextResponse.json(
        { success: false, message: auth.error },
        { status: auth.status }
      );
    }

    if (!["provider", "admin"].includes(auth.user.role)) {
      return NextResponse.json(
        { success: false, message: "Access denied" },
        { status: 403 }
      );
    }

    const { id } = await context.params;
    const { status } = await request.json();

    if (!allowedStatuses.includes(status)) {
      return NextResponse.json(
        { success: false, message: "Invalid booking status" },
        { status: 400 }
      );
    }

    await connectDB();

    const booking = await Booking.findById(id);

    if (!booking) {
      return NextResponse.json(
        { success: false, message: "Booking not found" },
        { status: 404 }
      );
    }

    const currentStatus = booking.status;
    const isAdmin = auth.user.role === "admin";
    const isProvider = auth.user.role === "provider";

    if (!transitions[currentStatus]?.includes(status)) {
      return NextResponse.json(
        {
          success: false,
          message: `Cannot change status from ${currentStatus} to ${status}`,
        },
        { status: 400 }
      );
    }

    if (isProvider) {
      if (status === "Accepted") {
        if (booking.providerId) {
          return NextResponse.json(
            { success: false, message: "This job is already assigned" },
            { status: 409 }
          );
        }
      } else if (
        !booking.providerId ||
        booking.providerId.toString() !== auth.user.id
      ) {
        return NextResponse.json(
          { success: false, message: "You cannot update this booking" },
          { status: 403 }
        );
      }
    }

    const update = {
      $set: { status },
      $push: {
        statusHistory: {
          status,
          changedBy: auth.user.id,
          changedAt: new Date(),
          note: `Status changed to ${status}`,
        },
      },
    };

    // Assign job to provider when accepting it.
    if (isProvider && status === "Accepted") {
      update.$set.providerId = auth.user.id;
    }

    const updatedBooking = await Booking.findOneAndUpdate(
      {
        _id: id,
        status: currentStatus,
        ...(isProvider && status === "Accepted"
          ? { providerId: null }
          : {}),
      },
      update,
      { new: true, runValidators: true }
    );

    if (!updatedBooking) {
      return NextResponse.json(
        { success: false, message: "Booking was updated by someone else. Refresh and try again." },
        { status: 409 }
      );
    }

    // Notify the customer about the status change.
    await Notification.create({
      userId: updatedBooking.customerId,
      title: "Booking Status Updated",
      message: `Your booking ${updatedBooking.trackingNumber} is now ${status}.`,
      bookingId: updatedBooking._id,
    });

    return NextResponse.json({
      success: true,
      message: "Booking status updated successfully",
      booking: updatedBooking,
    });
  } catch (error) {
    console.error("BOOKING STATUS ERROR:", error);

    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
