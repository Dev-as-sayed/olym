import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { PaymentStatus, OrderStatus } from "@/generated/prisma/enums";
import { PaymentService } from "@/lib/payments/service";

const paymentService = new PaymentService();

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json();
    const signature = req.headers.get("x-rocket-signature");

    const isValid = await paymentService.validateWebhook(
      "ROCKET",
      payload,
      signature || "",
    );

    if (!isValid) {
      console.error("Invalid Rocket webhook signature");
      return NextResponse.json(
        { message: "Invalid signature" },
        { status: 401 },
      );
    }

    const {
      trxn_id,
      amount,
      status,
      date,
      customer_number,
      merchant_invoice_no,
    } = payload;

    const payment = await prisma.payment.findFirst({
      where: {
        OR: [{ transactionId: trxn_id }, { reference: merchant_invoice_no }],
      },
      include: {
        order: {
          include: { items: true },
        },
      },
    });

    if (!payment) {
      console.error("Rocket webhook: Payment not found", payload);
      return NextResponse.json({ success: true });
    }

    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        senderPhone: customer_number || payment.senderPhone,
        rawResponse: payload,
      },
    });

    if (status === "success") {
      await prisma.$transaction(async (tx) => {
        await tx.payment.update({
          where: { id: payment.id },
          data: {
            status: PaymentStatus.PAID,
            transactionId: trxn_id,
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
    } else if (status === "failed") {
      await handleFailedPayment(payment);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("ROCKET WEBHOOK ERROR:", error);
    return NextResponse.json({ success: true }, { status: 200 });
  }
}

// Reuse the same handleFailedPayment function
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
