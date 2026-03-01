import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { PaymentStatus, OrderStatus } from "@/generated/prisma/enums";
import crypto from "crypto";
import { PaymentService } from "@/lib/payments/service";

const paymentService = new PaymentService();

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json();
    const signature = req.headers.get("x-bkash-signature");

    // Validate webhook signature
    const isValid = await paymentService.validateWebhook(
      "BKASH",
      payload,
      signature || "",
    );

    if (!isValid) {
      console.error("Invalid bKash webhook signature");
      return NextResponse.json(
        { message: "Invalid signature" },
        { status: 401 },
      );
    }

    const {
      paymentID,
      trxID,
      status,
      amount,
      merchantInvoiceNumber,
      senderMsisdn,
    } = payload;

    // Find payment by transaction ID
    const payment = await prisma.payment.findFirst({
      where: {
        OR: [
          { transactionId: paymentID },
          { transactionId: trxID },
          { reference: merchantInvoiceNumber },
        ],
      },
      include: {
        order: {
          include: {
            items: true,
          },
        },
      },
    });

    if (!payment) {
      console.error("bKash webhook: Payment not found", payload);
      return NextResponse.json(
        { message: "Payment not found" },
        { status: 404 },
      );
    }

    // Update payment with webhook data
    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        senderPhone: senderMsisdn || payment.senderPhone,
        rawResponse: payload,
      },
    });

    if (status === "success") {
      await prisma.$transaction(async (tx) => {
        // Update payment
        await tx.payment.update({
          where: { id: payment.id },
          data: {
            status: PaymentStatus.PAID,
            transactionId: trxID,
          },
        });

        // Update order
        await tx.order.update({
          where: { id: payment.orderId },
          data: {
            paymentStatus: PaymentStatus.PAID,
            orderStatus: OrderStatus.CONFIRMED,
          },
        });

        // Create delivery
        await tx.delivery.create({
          data: {
            orderId: payment.orderId,
            partner: "STEADFAST",
            status: "PENDING",
            estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
          },
        });
      });

      // Optional: Send confirmation email/SMS
      await sendPaymentConfirmation(payment.order.userId, payment.id);
    } else if (status === "failed" || status === "cancel") {
      await prisma.$transaction(async (tx) => {
        // Restore stock
        for (const item of payment.order.items) {
          await tx.product.update({
            where: { id: item.productId },
            data: {
              stock: { increment: item.quantity },
            },
          });
        }

        // Update payment
        await tx.payment.update({
          where: { id: payment.id },
          data: {
            status: PaymentStatus.FAILED,
          },
        });

        // Update order
        await tx.order.update({
          where: { id: payment.orderId },
          data: {
            paymentStatus: PaymentStatus.FAILED,
            orderStatus: OrderStatus.CANCELLED,
          },
        });
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("BKASH WEBHOOK ERROR:", error);

    // Return 200 to prevent bKash from retrying excessively
    return NextResponse.json(
      { message: "Webhook processed with errors" },
      { status: 200 },
    );
  }
}

async function sendPaymentConfirmation(userId: string, paymentId: string) {
  // Implement email/SMS sending logic
  console.log(`Payment confirmation sent for payment ${paymentId}`);
}
