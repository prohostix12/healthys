import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { phone, otp } = await req.json();

    if (!phone || !otp) {
      return NextResponse.json({ error: 'Phone number and OTP are required' }, { status: 400 });
    }

    if (otp !== '123456' && otp !== '000000') {
      // Allow 123456 or 000000 as valid mock OTPs
      return NextResponse.json({ error: 'Invalid OTP. Try using 123456 or 000000' }, { status: 400 });
    }

    // Find or create a user with this phone number
    let user = await User.findOne({ phone });
    if (!user) {
      // Auto-register a demo user so OTP login always succeeds for testing
      const cleanPhone = phone.replace(/[^0-9]/g, '');
      const email = `otp_${cleanPhone || Date.now()}@healthiys.com`;
      user = await User.create({
        name: `OTP User ${phone.slice(-4)}`,
        email,
        phone,
        role: 'user',
        isActive: true,
      });
    }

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
