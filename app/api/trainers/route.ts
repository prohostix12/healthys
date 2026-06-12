import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Trainer from '@/models/Trainer';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const ownerId = searchParams.get('ownerId');

    if (ownerId) {
      const trainer = await Trainer.findOne({ ownerId });
      return NextResponse.json({ success: true, trainer });
    } else {
      const trainers = await Trainer.find({}).sort({ createdAt: -1 });
      return NextResponse.json({ success: true, trainers });
    }
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const { _id, name, specialty, exp, rating, clients, color, tags, image, ownerId } = body;

    if (!name || !specialty || !exp) {
      return NextResponse.json({ error: 'name, specialty, and exp are required' }, { status: 400 });
    }

    const trainer = _id
      ? await Trainer.findByIdAndUpdate(_id, { name, specialty, exp, rating, clients, color, tags, image, ownerId }, { new: true })
      : await Trainer.findOneAndUpdate(
          { ownerId: ownerId || name },
          { name, specialty, exp, rating, clients, color, tags, image, ownerId: ownerId || name },
          { upsert: true, new: true }
        );

    return NextResponse.json({ success: true, trainer });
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

    const result = await Trainer.deleteOne({ _id: id });
    return NextResponse.json({ success: true, deleted: result.deletedCount > 0 });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
