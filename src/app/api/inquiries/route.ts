import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const status = searchParams.get("status");
  const priority = searchParams.get("priority");

  const inquiries = await prisma.inquiry.findMany({
    where: {
      status: status ? (status as any) : undefined,
      priority: priority ? (priority as any) : undefined,
    },
    include: {
      user: true,
      product: {
        include: { images: true },
      },
      address: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return NextResponse.json(inquiries);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const inquiry = await prisma.inquiry.create({
      data: {
        userId: body.userId,
        productId: body.productId,
        addressId: body.addressId,

        customerName: body.customerName,
        customerEmail: body.customerEmail,
        customerPhone: body.customerPhone,

        quantity: body.quantity || 1,
        message: body.message,

        preferredContact: body.preferredContact,
        preferredTime: body.preferredTime,
      },
    });

    return NextResponse.json(inquiry, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to create inquiry" },
      { status: 500 },
    );
  }
}
