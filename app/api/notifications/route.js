
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Notification from "@/server/models/Notification";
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

    const notifications = await Notification.find({
      userId: auth.user.id,
    })
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();

    const unreadCount = await Notification.countDocuments({
      userId: auth.user.id,
      isRead: false,
    });

    return NextResponse.json({
      success: true,
      notifications,
      unreadCount,
    });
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

    await connectDB();

    const { notificationId } = await request.json();

    const filter = { userId: auth.user.id };

    if (notificationId) {
      filter._id = notificationId;
    }

    const result = await Notification.updateMany(
      filter,
      { $set: { isRead: true } }
    );

    return NextResponse.json({
      success: true,
      message: "Notifications marked as read",
      modifiedCount: result.modifiedCount,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
