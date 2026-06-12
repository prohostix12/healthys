import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Workout from '@/models/Workout';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('userId');
    const query = userId ? { userId } : {};
    const workouts = await Workout.find(query)
      .populate('userId', 'name')
      .populate('trainerId', 'name')
      .sort({ createdAt: -1 });
    return NextResponse.json({ success: true, workouts });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const workout = await Workout.create(body);
    return NextResponse.json({ success: true, workout }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
