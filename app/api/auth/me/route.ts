import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get('healthiys-token')?.value;
    if (!token)
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

    let payload: { id: string; email: string; role: string };
    try {
      payload = jwt.verify(token, process.env.JWT_SECRET as string) as typeof payload;
    } catch {
      return NextResponse.json({ error: 'Invalid or expired token' }, { status: 401 });
    }

    await connectDB();
    const user = await User.findById(payload.id).select('-password');
    if (!user)
      return NextResponse.json({ error: 'User not found' }, { status: 404 });

    return NextResponse.json({
      success: true,
      user: {
        id: user._id,
        name: user.name ?? 'Not Provided',
        email: user.email ?? 'Not Provided',
        phone: user.phone ?? 'Not Provided',
        role: user.role ?? 'user',
        age: user.age ?? null,
        gender: user.gender ?? null,
        height: user.height ?? null,
        weight: user.weight ?? null,
        medicalConditions: user.medicalConditions ?? [],
        fitnessGoal: user.fitnessGoal ?? null,
        activityLevel: user.activityLevel ?? null,
        dietaryPreference: user.dietaryPreference ?? null,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });
  } catch (err) {
    console.error('Me route error:', err);
    return NextResponse.json({ error: 'Server error', details: String(err) }, { status: 500 });
  }
}
