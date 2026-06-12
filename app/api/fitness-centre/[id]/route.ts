import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import FitnessCentre from '@/models/FitnessCentre';
import Notification from '@/models/Notification';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest, context: any) {
  try {
    const { params } = context;
    const { id } = await params;
    await connectDB();
    const centre = await FitnessCentre.findById(id);
    if (!centre) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ success: true, centre, service: centre });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, context: any) {
  try {
    const { params } = context;
    const { id } = await params;
    await connectDB();
    const body = await req.json();
    
    // Status can be updated by admin (Approve/Reject) or by owner (Pending/Edit)
    const updated = await FitnessCentre.findByIdAndUpdate(
      id,
      { ...body, updatedAt: new Date() },
      { new: true }
    );
    
    if (!updated) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    // If Admin approved/rejected, notify the creator
    if (body.status === 'Approved' || body.status === 'Rejected') {
      await Notification.create({
        userId: updated.adminId, // creator's id
        title: `Service ${body.status}`,
        message: `Your centre "${updated.centreName}" has been ${body.status.toLowerCase()}.`,
        type: 'system',
      });
    }

    return NextResponse.json({ success: true, centre: updated, service: updated });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, context: any) {
  try {
    const { params } = context;
    const { id } = await params;
    await connectDB();
    // Soft delete: hide from Admin Panel but keep on website
    const result = await FitnessCentre.findByIdAndUpdate(id, { hiddenFromAdmin: true });
    if (!result) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ success: true, deleted: true });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
