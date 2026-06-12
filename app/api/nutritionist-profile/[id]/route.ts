import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import NutritionistProfile from '@/models/NutritionistProfile';
import Notification from '@/models/Notification';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest, context: any) {
  try {
    const { id } = await context.params;
    await connectDB();
    const profile = await NutritionistProfile.findById(id);
    if (!profile) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ success: true, profile });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, context: any) {
  try {
    const { id } = await context.params;
    await connectDB();
    const body = await req.json();

    const updated = await NutritionistProfile.findByIdAndUpdate(
      id,
      { ...body, updatedAt: new Date() },
      { new: true }
    );
    if (!updated) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    // Notify the submitter when admin approves or rejects
    if (body.status === 'Approved' || body.status === 'Rejected') {
      await Notification.create({
        userId:  updated.userId,
        title:   `Nutritionist Profile ${body.status}`,
        message: `Your nutritionist profile "${updated.name}" has been ${body.status.toLowerCase()} by the admin.${body.adminRemarks ? ' Remarks: ' + body.adminRemarks : ''}`,
        type:    'system',
      });
    }

    return NextResponse.json({ success: true, profile: updated });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, context: any) {
  try {
    const { id } = await context.params;
    await connectDB();
    const result = await NutritionistProfile.findByIdAndUpdate(id, { hiddenFromAdmin: true });
    if (!result) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
