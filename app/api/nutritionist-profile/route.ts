import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { connectDB } from '@/lib/mongodb';
import NutritionistProfile from '@/models/NutritionistProfile';
import User from '@/models/User';
import Notification from '@/models/Notification';

export const dynamic = 'force-dynamic';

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

// ── GET ─────────────────────────────────────────
export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const mine    = searchParams.get('mine') === 'true';
    const status  = searchParams.get('status');
    const search  = searchParams.get('search');
    const all     = searchParams.get('all') === 'true'; // admin only

    let query: any = {};

    if (mine) {
      const user = await getUser(req);
      if (!user) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });
      query.userId = user._id.toString();
      query.hiddenFromAdmin = { $ne: true };
    } else if (all) {
      // admin view – show everything except soft-deleted
      query.hiddenFromAdmin = { $ne: true };
      if (status) query.status = status;
    } else {
      // public view – approved only
      query.status = 'Approved';
    }

    if (search) {
      query.$or = [
        { name:             { $regex: search, $options: 'i' } },
        { nutritionCategory:{ $regex: search, $options: 'i' } },
        { specialization:   { $regex: search, $options: 'i' } },
      ];
    }

    const profiles = await NutritionistProfile.find(query).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, profiles });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

// ── POST (create / update) ───────────────────────
export async function POST(req: NextRequest) {
  try {
    const user = await getUser(req);
    if (!user) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    await connectDB();
    const body = await req.json();
    const { _id, ...fields } = body;

    // Required fields check
    const required = ['name','email','phone','qualification','experience','specialization','nutritionCategory','bio'];
    for (const f of required) {
      if (!fields[f]) return NextResponse.json({ error: `Missing required field: ${f}` }, { status: 400 });
    }

    let profile;
    if (_id) {
      profile = await NutritionistProfile.findByIdAndUpdate(
        _id,
        { ...fields, updatedAt: new Date() },
        { new: true }
      );
      if (!profile) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    } else {
      profile = await NutritionistProfile.create({
        ...fields,
        userId: user._id.toString(),
        status: 'Pending',
      });

      // Notify all admins
      const admins = await User.find({ role: 'admin' });
      const notifications = admins.map((admin) => ({
        userId:  admin._id,
        title:   'New Nutritionist Submission',
        message: `${user.name} submitted a new Nutritionist profile: "${fields.name}" (${fields.nutritionCategory}) for approval.`,
        type:    'system',
      }));
      if (notifications.length) await Notification.insertMany(notifications);
    }

    return NextResponse.json({ success: true, profile });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

// ── DELETE (soft) ────────────────────────────────
export async function DELETE(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'Provide id' }, { status: 400 });
    await NutritionistProfile.findByIdAndUpdate(id, { hiddenFromAdmin: true });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
