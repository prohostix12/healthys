// app/api/services/route.ts
import { NextResponse, NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';
import { connectDB } from '@/lib/mongodb';
import { Service } from '@/models/Service';
import Notification from '@/models/Notification';
import User from '@/models/User';

// Helper to get user from JWT cookie
async function getUser(req: NextRequest) {
  const token = req.cookies.get('healthiys-token')?.value;
  if (!token) return null;
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET as string) as any;
    await connectDB();
    const user = await User.findById(payload.id);
    return user;
  } catch {
    return null;
  }
}

// POST: fitness user submits a new service
export async function POST(req: NextRequest) {
  const user = await getUser(req);
  if (!user) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });
  if (user.role !== 'fitness')
    return NextResponse.json({ error: 'Only fitness users can add services' }, { status: 403 });

  const body = await req.json();
  const { serviceName, serviceType, location, description, contactDetails,
          image, address, phone, email, offerings, workingHours } = body;

  if (!serviceName || !serviceType || !location || !description)
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });

  await connectDB();
  const newService = await Service.create({
    serviceName,
    serviceType,
    ownerId:        user._id.toString(),
    ownerName:      user.name,
    location,
    description,
    contactDetails: contactDetails || `Phone: ${phone} | Email: ${email}`,
    image,
    address,
    phone,
    email,
    offerings:      offerings || [],
    workingHours:   workingHours || { open: '06:00', close: '22:00' },
    status:         'Pending',
  });

  // Notify all admins
  const admins = await User.find({ role: 'admin' });
  const notifications = admins.map((admin) => ({
    userId:  admin._id,
    title:   'New Service Submission',
    message: `${user.name} submitted a new ${serviceType}: "${serviceName}"`,
    type:    'system',
  }));
  if (notifications.length) await Notification.insertMany(notifications);

  return NextResponse.json({ success: true, service: newService }, { status: 201 });
}

// GET: list services
// ?status=Approved  → public approved services (default)
// ?status=Pending   → admin use
// ?mine=true        → current user's own services (all statuses)
export async function GET(req: NextRequest) {
  await connectDB();
  const url    = new URL(req.url);
  const mine   = url.searchParams.get('mine') === 'true';
  const status = url.searchParams.get('status');

  if (mine) {
    const user = await getUser(req);
    if (!user) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });
    const services = await Service.find({ ownerId: user._id.toString() }).sort({ createdAt: -1 });
    return NextResponse.json({ services });
  }

  const filter: Record<string, string> = {};
  if (status) filter.status = status;
  else filter.status = 'Approved'; // public default

  const services = await Service.find(filter).sort({ createdAt: -1 });
  return NextResponse.json({ services });
}
