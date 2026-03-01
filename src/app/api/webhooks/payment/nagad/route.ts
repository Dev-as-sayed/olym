import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { PaymentStatus, OrderStatus } from "@/generated/prisma/enums";
import { PaymentService } from "@/lib/payments/service";

const paymentService = new PaymentService();

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json();
    const signature = req.headers.get("x-nagad-signature");

    const isValid = await paymentService.validateWebhook(
      "NAGAD",
      payload,
      signature || "",
    );

    if (!isValid) {
      console.error("Invalid Nagad webhook signature");
      return NextResponse.json(
        { message: "Invalid signature" },
        { status: 401 },
      );
    }

    const {
      order_id,
      payment_ref_id,
      status,
      amount,
      issuer_payment_datetime,
      issuer_payment_ref,
      customer_mobile_no,
    } = payload;

    const payment = await prisma.payment.findFirst({
      where: {
        OR: [
          { orderId: order_id },
          { transactionId: payment_ref_id },
          { reference: issuer_payment_ref },
        ],
      },
      include: {
        order: {
          include: { items: true },
        },
      },
    });

    if (!payment) {
      console.error("Nagad webhook: Payment not found", payload);
      return NextResponse.json({ success: true }); // Ack to prevent retries
    }

    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        senderPhone: customer_mobile_no || payment.senderPhone,
        rawResponse: payload,
      },
    });

    if (status === "Success") {
      await prisma.$transaction(async (tx) => {
        await tx.payment.update({
          where: { id: payment.id },
          data: {
            status: PaymentStatus.PAID,
            transactionId: payment_ref_id,
          },
        });

        await tx.order.update({
          where: { id: payment.orderId },
          data: {
            paymentStatus: PaymentStatus.PAID,
            orderStatus: OrderStatus.CONFIRMED,
          },
        });

        await tx.delivery.create({
          data: {
            orderId: payment.orderId,
            partner: "STEADFAST",
            status: "PENDING",
            estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
          },
        });
      });

      await sendPaymentConfirmation(payment.order.userId, payment.id);
    } else if (status === "Failed") {
      await handleFailedPayment(payment);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("NAGAD WEBHOOK ERROR:", error);
    return NextResponse.json({ success: true }, { status: 200 });
  }
}

async function handleFailedPayment(payment: any) {
  await prisma.$transaction(async (tx) => {
    for (const item of payment.order.items) {
      await tx.product.update({
        where: { id: item.productId },
        data: { stock: { increment: item.quantity } },
      });
    }

    await tx.payment.update({
      where: { id: payment.id },
      data: { status: PaymentStatus.FAILED },
    });

    await tx.order.update({
      where: { id: payment.orderId },
      data: {
        paymentStatus: PaymentStatus.FAILED,
        orderStatus: OrderStatus.CANCELLED,
      },
    });
  });
}

async function sendPaymentConfirmation(userId: string, paymentId: string) {
  // Implement email/SMS sending logic
  console.log(`Payment confirmation sent for payment ${paymentId}`);
}
