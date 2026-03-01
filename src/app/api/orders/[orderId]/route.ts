import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { getAuthSession } from "@/lib/auth";

type Params = {
  params: Promise<{ orderId: string }>;
};

/**
 * USER → View own order
 * ADMIN → View any order
 */
export async function GET(req: Request, { params }: Params) {
  const session = await getAuthSession();

  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { orderId } = await params; // ⭐ important

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: {
      items: {
        include: {
          product: { select: { name: true } },
        },
      },
      address: true,
      payment: true,
      delivery: true,
    },
  });

  if (!order) {
    return NextResponse.json({ message: "Order not found" }, { status: 404 });
  }

  if (session.user.role !== "ADMIN" && order.userId !== session.user.id) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  return NextResponse.json(order);
}

/**
 * ADMIN → Update order status
 */
export async function PUT(req: Request, { params }: Params) {
  await requireAdmin();

  const { orderId } = await params; // ⭐ important
  const body = await req.json();

  const updated = await prisma.order.update({
    where: { id: orderId },
    data: body,
  });

  return NextResponse.json(updated);
}
