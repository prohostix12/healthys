import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { email, password } = await req.json();
    const adminEmail = (process.env.ADMIN_EMAIL || 'admin@healthy.com').toLowerCase().trim();
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@12345';

    if (!email || !password)
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });

    let user = await User.findOne({ email });

    if (email.toLowerCase() === adminEmail && password === adminPassword) {
      if (!user) {
        const hashed = await bcrypt.hash(adminPassword, 10);
        user = await User.create({ name: 'Admin', email: adminEmail, password: hashed, role: 'admin' });
      } else if (!user.password || !(await bcrypt.compare(adminPassword, user.password))) {
        const hashed = await bcrypt.hash(adminPassword, 10);
        user = await User.findOneAndUpdate({ email: adminEmail }, { password: hashed, role: 'admin' }, { new: true });
      }
    }

    if (!user)
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });

    const match = await bcrypt.compare(password, user.password || '');
    if (!match)
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET as string,
      { expiresIn: '7d' }
    );

    const res = NextResponse.json({
      success: true,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });

    res.cookies.set('healthiys-token', token, { httpOnly: true, maxAge: 7 * 24 * 60 * 60 });
    return res;
  } catch (err) {
    return NextResponse.json({ error: 'Server error', details: String(err) }, { status: 500 });
  }
}
