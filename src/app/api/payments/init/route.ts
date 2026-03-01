import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { PaymentService } from "@/lib/payments/service";

const paymentService = new PaymentService();

export async function POST(req: Request) {
  try {
    const { orderId, provider } = await req.json();

    if (!orderId || !provider) {
      return NextResponse.json(
        { message: "orderId and provider required" },
        { status: 400 },
      );
    }

    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: { user: true },
    });

    if (!order) {
      return NextResponse.json({ message: "Order not found" }, { status: 404 });
    }

    if (order.paymentStatus === "PAID") {
      return NextResponse.json(
        { message: "Order already paid" },
        { status: 400 },
      );
    }

    // Validate phone number exists for mobile payments
    if (!order.user?.phone) {
      return NextResponse.json(
        { message: "User phone is required for this payment provider" },
        { status: 400 },
      );
    }

    // ✅ Pass both provider (as method) and the payment details
    const paymentInit = await paymentService.initiate(provider, {
      method: provider, // Add the method from the request
      orderId: order.id,
      amount: order.totalAmount,
      senderPhone: order.user.phone,
      // Add any other required fields based on your PaymentInitiateRequest type
      // customerName: order.user.name,
      // customerEmail: order.user.email,
      // etc.
    });

    // save payment record
    await prisma.payment.create({
      data: {
        orderId: order.id,
        userId: order.userId,
        provider,
        amount: order.totalAmount,
        transactionId: paymentInit.transactionId ?? "",
      },
    });

    return NextResponse.json(paymentInit);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Payment initialization failed" },
      { status: 500 },
    );
  }
}
