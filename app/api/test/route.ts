import { connectDB } from '@/lib/mongodb';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    await connectDB();
    return NextResponse.json({ message: 'Database Connected' });
  } catch (error) {
    const reason = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ message: 'Database connection failed', reason }, { status: 500 });
  }
}
