import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";

/**
 * ADMIN → Confirm order (after payment / COD call)
 */
export async function POST(req: Request) {
  await requireAdmin();
  const { orderId } = await req.json();

  const order = await prisma.order.findUnique({
    where: { id: orderId },
  });

  if (!order) {
    return NextResponse.json({ message: "Order not found" }, { status: 404 });
  }

  const updated = await prisma.order.update({
    where: { id: orderId },
    data: {
      orderStatus: "CONFIRMED",
      paymentStatus: order.paymentMethod === "COD" ? "PENDING" : "PAID",
    },
  });

  return NextResponse.json(updated);
}
