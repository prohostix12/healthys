import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Membership from '@/models/Membership';

export const dynamic = 'force-dynamic';

// ── GET: public → active only; admin?all=true → all ──────────
export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const all = new URL(req.url).searchParams.get('all') === 'true';
    const query = all ? {} : { isActive: true };
    const memberships = await Membership.find(query).sort({ sortOrder: 1, createdAt: 1 });
    return NextResponse.json({ success: true, memberships });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

// ── POST: create ──────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const { name, price, starLabel, starColor, features, isActive, sortOrder } = body;

    if (!name || !price || !starLabel || !starColor) {
      return NextResponse.json({ error: 'name, price, starLabel and starColor are required' }, { status: 400 });
    }

    const plan = await Membership.create({ name, price, starLabel, starColor, features: features ?? [], isActive: isActive ?? true, sortOrder: sortOrder ?? 0 });
    return NextResponse.json({ success: true, plan }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

// ── PUT: update ───────────────────────────────────────────────
export async function PUT(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const { _id, ...fields } = body;
    if (!_id) return NextResponse.json({ error: 'Missing _id' }, { status: 400 });

    // Use $set to ensure arrays (features) are fully replaced, not partially merged
    const plan = await Membership.findByIdAndUpdate(
      _id,
      { $set: { ...fields, updatedAt: new Date() } },
      { new: true, runValidators: true }
    );
    if (!plan) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ success: true, plan });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

// ── DELETE ────────────────────────────────────────────────────
export async function DELETE(req: NextRequest) {
  try {
    await connectDB();
    const id = new URL(req.url).searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });

    const result = await Membership.findByIdAndDelete(id);
    if (!result) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
