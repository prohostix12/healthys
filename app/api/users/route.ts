import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const role = searchParams.get('role');
    const query = role ? { role } : {};
    const users = await User.find(query).select('-password').sort({ createdAt: -1 });
    return NextResponse.json({ success: true, users });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const {
      _id, name, email, password, phone, role = 'user',
      age, gender, height, weight,
      medicalConditions, fitnessGoal, activityLevel, dietaryPreference,
    } = body;

    if (!name || !email) {
      return NextResponse.json({ error: 'Name and email are required' }, { status: 400 });
    }

    if (_id) {
      // ── Update existing user ──────────────────────────────────
      const updateData: Record<string, unknown> = { name, email, phone, role };
      if (age !== undefined && age !== '')              updateData.age               = Number(age);
      if (gender)                                       updateData.gender            = gender;
      if (height !== undefined && height !== '')        updateData.height            = Number(height);
      if (weight !== undefined && weight !== '')        updateData.weight            = Number(weight);
      if (Array.isArray(medicalConditions))             updateData.medicalConditions = medicalConditions;
      if (fitnessGoal !== undefined)                    updateData.fitnessGoal       = fitnessGoal;
      if (activityLevel !== undefined)                  updateData.activityLevel     = activityLevel;
      if (dietaryPreference !== undefined)              updateData.dietaryPreference = dietaryPreference;

      const user = await User.findByIdAndUpdate(_id, updateData, { new: true }).select('-password');
      if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });
      return NextResponse.json({ success: true, user });
    }

    // ── Create new user ─────────────────────────────────────────
    const exists = await User.findOne({ email });
    if (exists) {
      return NextResponse.json({ error: 'User already exists with this email' }, { status: 400 });
    }

    const hashed = password ? await bcrypt.hash(password, 10) : await bcrypt.hash('Welcome123!', 10);

    const newUserData: Record<string, unknown> = { name, email, password: hashed, phone, role };
    if (age !== undefined && age !== '')         newUserData.age               = Number(age);
    if (gender)                                  newUserData.gender            = gender;
    if (height !== undefined && height !== '')   newUserData.height            = Number(height);
    if (weight !== undefined && weight !== '')   newUserData.weight            = Number(weight);
    if (Array.isArray(medicalConditions))        newUserData.medicalConditions = medicalConditions;
    if (fitnessGoal)                             newUserData.fitnessGoal       = fitnessGoal;
    if (activityLevel)                           newUserData.activityLevel     = activityLevel;
    if (dietaryPreference)                       newUserData.dietaryPreference = dietaryPreference;

    const user = await User.create(newUserData);
    const userObj = user.toObject();
    delete (userObj as Record<string, unknown>).password;
    return NextResponse.json({ success: true, user: userObj }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const id    = searchParams.get('id');
    const email = searchParams.get('email');

    if (!id && !email) {
      return NextResponse.json({ error: 'Provide id or email to delete' }, { status: 400 });
    }

    const query = id ? { _id: id } : { email };
    const result = await User.deleteOne(query);
    return NextResponse.json({ success: true, deleted: result.deletedCount > 0 });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
