import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { connectDB } from '@/lib/mongodb';
import FitnessCentre from '@/models/FitnessCentre';
import User from '@/models/User';
import Notification from '@/models/Notification';

export const dynamic = 'force-dynamic';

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

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const mine = searchParams.get('mine') === 'true';
    const adminId = searchParams.get('adminId');
    const centreType = searchParams.get('centreType');
    const status = searchParams.get('status');
    const search = searchParams.get('search');
    const location = searchParams.get('location');
    const id = searchParams.get('id');

    if (id) {
      const centre = await FitnessCentre.findById(id);
      return NextResponse.json({ success: true, centre, service: centre }); // send 'service' alias for older frontend code
    }

    let query: any = {};

    if (mine) {
      const user = await getUser(req);
      if (!user) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });
      query.adminId = user._id.toString();
      // Exclude records the admin soft-deleted from their own view
      query.hiddenFromAdmin = { $ne: true };
    } else if (adminId) {
      query.adminId = adminId;
      // Exclude records the admin soft-deleted from their own view
      query.hiddenFromAdmin = { $ne: true };
    } else {
      // If not querying for 'mine' or specific 'adminId', only show what is asked or default to Approved
      if (status) {
        query.status = status;
      } else {
        query.status = 'Approved';
      }
    }

    if (centreType) {
      query.centreType = centreType;
    }

    // Overwrite status if explicitly provided, even if mine is true
    if (status) {
      query.status = status;
    }

    if (search) {
      query.$or = [
        { centreName: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    const centres = await FitnessCentre.find(query).sort({ createdAt: -1 });
    const total = await FitnessCentre.countDocuments(query);

    return NextResponse.json({ success: true, centres, services: centres, total }); // 'services' alias for older frontend code compatibility
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getUser(req);
    if (!user) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    await connectDB();
    const body = await req.json();
    const { _id, centreType, centreName, description, location, address, phone, email, trainers, programs, workingHours, membershipPlans, facilities, image, status } = body;

    if (!centreType || !centreName || !location || !address || !phone || !email) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    let centre;
    if (_id) {
      // It's an update
      centre = await FitnessCentre.findByIdAndUpdate(
        _id,
        { centreType, centreName, description, location, address, phone, email, trainers, programs, workingHours, membershipPlans, facilities, image, status, updatedAt: new Date() },
        { new: true }
      );
    } else {
      // It's a creation
      centre = new FitnessCentre({
        centreType,
        centreName,
        description,
        location,
        address,
        phone,
        email,
        trainers,
        programs,
        workingHours,
        membershipPlans,
        facilities,
        image,
        status: status || 'Pending',
        adminId: user._id.toString(),
      });
      await centre.save();

      // Notify all admins about new submission
      const admins = await User.find({ role: 'admin' });
      const notifications = admins.map((admin) => ({
        userId:  admin._id,
        title:   'New Centre Submission',
        message: `${user.name} submitted a new ${centreType}: "${centreName}" for approval.`,
        type:    'system',
      }));
      if (notifications.length) await Notification.insertMany(notifications);
    }

    return NextResponse.json({ success: true, centre, service: centre });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Provide id to delete' }, { status: 400 });
    }

    const result = await FitnessCentre.updateOne({ _id: id }, { hiddenFromAdmin: true });
    return NextResponse.json({ success: true, deleted: result.modifiedCount > 0 });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
