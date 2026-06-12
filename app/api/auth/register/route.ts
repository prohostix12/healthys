import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const {
      name, email, password, phone, role,
      age, gender, height, weight,
      medicalConditions, fitnessGoal, activityLevel, dietaryPreference,
    } = body;

    if (!name || !email || !password)
      return NextResponse.json({ error: 'Name, email and password are required' }, { status: 400 });

    const exists = await User.findOne({ email });
    if (exists)
      return NextResponse.json({ error: 'User already exists with this email' }, { status: 400 });

    const hashed = await bcrypt.hash(password, 10);

    const userData: Record<string, unknown> = {
      name,
      email,
      password: hashed,
      phone: phone || undefined,
      role: role || 'user',
    };

    // Save health profile only for user role
    if ((role || 'user') === 'user') {
      if (age !== undefined) userData.age = Number(age);
      if (gender) userData.gender = gender;
      if (height !== undefined) userData.height = Number(height);
      if (weight !== undefined) userData.weight = Number(weight);
      if (medicalConditions) userData.medicalConditions = medicalConditions;
      if (fitnessGoal) userData.fitnessGoal = fitnessGoal;
      if (activityLevel) userData.activityLevel = activityLevel;
      if (dietaryPreference) userData.dietaryPreference = dietaryPreference;
    }

    const user = await User.create(userData);

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET as string,
      { expiresIn: '7d' }
    );

    const res = NextResponse.json({
      success: true,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    }, { status: 201 });

    res.cookies.set('healthiys-token', token, { httpOnly: true, maxAge: 7 * 24 * 60 * 60 });
    return res;
  } catch (err) {
    console.error('Registration Error:', err);
    return NextResponse.json({ error: 'Server error', details: String(err) }, { status: 500 });
  }
}
