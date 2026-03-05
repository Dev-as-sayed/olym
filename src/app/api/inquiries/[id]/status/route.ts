import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const body = await req.json();

  const inquiry = await prisma.inquiry.update({
    where: { id },
    data: {
      status: body.status,
      adminNotes: body.adminNotes,
      assignedTo: body.assignedTo,
      lastContacted: body.lastContacted,
      nextFollowUp: body.nextFollowUp,
    },
  });

  return NextResponse.json(inquiry);
}
