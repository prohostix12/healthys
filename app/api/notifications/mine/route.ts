// app/api/notifications/mine/route.ts
// Returns notifications for the currently authenticated user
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

export async function GET(req: NextRequest) {
  const user = await getUser(req);
  if (!user) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

  await connectDB();
  const notifications = await Notification
    .find({ userId: user._id })
    .sort({ createdAt: -1 })
    .lean();

  return NextResponse.json({ notifications });
}
