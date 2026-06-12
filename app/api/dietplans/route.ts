import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import DietPlan from '@/models/DietPlan';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('userId');
    const nutritionistId = searchParams.get('nutritionistId');
    const query: Record<string, string> = {};
    if (userId) query.userId = userId;
    if (nutritionistId) query.nutritionistId = nutritionistId;
    const plans = await DietPlan.find(query)
      .populate('userId', 'name email')
      .populate('nutritionistId', 'name email')
      .sort({ createdAt: -1 });
    return NextResponse.json({ success: true, plans });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const plan = await DietPlan.create(body);
    return NextResponse.json({ success: true, plan }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
