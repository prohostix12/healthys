// app/api/notifications/route.ts
// Admin-facing: GET pending notifications, PUT to mark read
import { NextResponse, NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';
import { connectDB } from '@/lib/mongodb';
import Notification from '@/models/Notification';
import User from '@/models/User';

async function getUser(req: NextRequest) {
  const token = req.cookies.get('healthiys-token')?.value;
  if (!token) return null;
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET as string) as any;
    await connectDB();
    return await User.findById(payload.id);
  } catch {
    return null;
  }
}

// GET all unread notifications (admin: all system ones, others: their own)
export async function GET(req: NextRequest) {
  await connectDB();
  const user = await getUser(req);
  const url  = new URL(req.url);
  const type = url.searchParams.get('type') || 'system';

  const filter: Record<string, any> = { type, isRead: false };
  // If not admin, restrict to own notifications
  if (user && user.role !== 'admin') {
    filter.userId = user._id;
  }

  const notifications = await Notification.find(filter).sort({ createdAt: -1 }).lean();
  return NextResponse.json({ notifications });
}

// PUT: mark a notification as read
export async function PUT(req: NextRequest) {
  await connectDB();
  const { id, isRead } = await req.json();
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  await Notification.findByIdAndUpdate(id, { isRead });
  return NextResponse.json({ success: true });
}
