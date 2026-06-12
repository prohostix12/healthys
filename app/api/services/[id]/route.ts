// app/api/services/[id]/route.ts
import { NextResponse, NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';
import { connectDB } from '@/lib/mongodb';
import { Service } from '@/models/Service';
import User from '@/models/User';
import Notification from '@/models/Notification';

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

// GET a single service by id (from path param)
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  await connectDB();
  const service = await Service.findById(id);
  if (!service) return NextResponse.json({ error: 'Service not found' }, { status: 404 });
  return NextResponse.json({ service });
}

// PUT: admin approve/reject  OR  fitness owner update their own service
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = await getUser(req);
  if (!user) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

  const { id } = params;
  await connectDB();
  const service = await Service.findById(id);
  if (!service) return NextResponse.json({ error: 'Service not found' }, { status: 404 });

  const body = await req.json();

  // ── Admin: approve / reject ──
  if (user.role === 'admin') {
    const { action, status, remarks } = body;

    // Support both { action: 'approve' } and { status: 'Approved' }
    const newStatus = status
      ? status
      : action === 'approve' ? 'Approved' : 'Rejected';

    if (!['Approved', 'Rejected', 'Pending'].includes(newStatus))
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 });

    service.status = newStatus;
    if (remarks) service.adminRemarks = remarks;
    await service.save();

    await Notification.create({
      userId:  service.ownerId,
      title:   `Your service has been ${newStatus}`,
      message: remarks ? `Admin remarks: ${remarks}` : `Your service "${service.serviceName}" was ${newStatus}.`,
      type:    'system',
    });

    return NextResponse.json({ success: true, service });
  }

  // ── Fitness Owner: edit their own service ──
  if (user.role === 'fitness') {
    if (service.ownerId.toString() !== user._id.toString())
      return NextResponse.json({ error: 'Not authorised to edit this service' }, { status: 403 });

    const {
      serviceName, serviceType, location, description,
      contactDetails, image, address, phone, email,
      offerings, workingHours, status: newStatus,
    } = body;

    if (serviceName)    service.serviceName    = serviceName;
    if (serviceType)    service.serviceType    = serviceType;
    if (location)       service.location       = location;
    if (description)    service.description    = description;
    if (image !== undefined)  service.image    = image;
    if (address !== undefined) (service as any).address = address;
    if (phone !== undefined)   (service as any).phone   = phone;
    if (email !== undefined)   (service as any).email   = email;
    if (offerings)             (service as any).offerings    = offerings;
    if (workingHours)          (service as any).workingHours = workingHours;
    if (contactDetails) service.contactDetails = contactDetails;
    // Allow re-submission after rejection
    if (newStatus) service.status = newStatus;

    await service.save();
    return NextResponse.json({ success: true, service });
  }

  return NextResponse.json({ error: 'Unauthorised' }, { status: 403 });
}

// DELETE: owner can delete own pending service
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = await getUser(req);
  if (!user) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

  const { id } = params;
  await connectDB();
  const service = await Service.findById(id);
  if (!service) return NextResponse.json({ error: 'Service not found' }, { status: 404 });

  if (user.role !== 'admin' && service.ownerId.toString() !== user._id.toString())
    return NextResponse.json({ error: 'Not authorised' }, { status: 403 });

  await service.deleteOne();
  return NextResponse.json({ success: true });
}
