import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Appointment from '@/models/Appointment';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const userId         = searchParams.get('userId');
    const trainerId      = searchParams.get('trainerId');
    const nutritionistId = searchParams.get('nutritionistId');
    const type           = searchParams.get('type');

    // Build query — use plain string matching for all ID fields
    // since nutritionistId is stored as a String in the schema
    const query: Record<string, unknown> = {};
    if (userId)         query.userId         = userId;
    if (trainerId)      query.trainerId      = trainerId;
    if (nutritionistId) query.nutritionistId = nutritionistId;
    if (type)           query.type           = type;

    const appointments = await Appointment
      .find(query)
      .sort({ appointmentDate: 1 });

    return NextResponse.json({ success: true, appointments });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();

    // Ensure required fields
    if (!body.appointmentDate || !body.type) {
      return NextResponse.json({ error: 'appointmentDate and type are required' }, { status: 400 });
    }

    const appointment = await Appointment.create(body);
    return NextResponse.json({ success: true, appointment }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
