import { NextResponse } from "next/server";
import { createPathaoDelivery } from "@/lib/delivery/pathao";
import { createSteadfastDelivery } from "@/lib/delivery/steadfast";
import { getAuthSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const session = await getAuthSession();

    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { orderId, provider } = await req.json();

    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: { user: true },
    });

    if (!order) {
      return NextResponse.json({ message: "Order not found" }, { status: 404 });
    }

    let deliveryResponse;

    switch (provider) {
      case "PATHAO":
        deliveryResponse = await createPathaoDelivery(order);
        break;

      case "STEADFAST":
        deliveryResponse = await createSteadfastDelivery(order);
        break;

      default:
        return NextResponse.json(
          { message: "Invalid delivery provider" },
          { status: 400 },
        );
    }

    const delivery = await prisma.delivery.create({
      data: {
        orderId: order.id,
        partner: provider,
        trackingCode: deliveryResponse.trackingId,
        status: "PENDING",
      },
    });

    return NextResponse.json({ success: true, delivery });
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || "Delivery creation failed" },
      { status: 500 },
    );
  }
}
