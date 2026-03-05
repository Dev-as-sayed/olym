import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  const inquiry = await prisma.inquiry.findUnique({
    where: { id },
    include: {
      user: true,
      product: {
        include: { images: true },
      },
      address: true,
    },
  });

  if (!inquiry) {
    return NextResponse.json({ message: "Inquiry not found" }, { status: 404 });
  }

  return NextResponse.json(inquiry);
}
