import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const { transactionId, status, rawResponse } = await req.json();

  const payment = await prisma.payment.findFirst({
    where: { transactionId },
  });

  if (!payment)
    return NextResponse.json({ message: "Payment not found" }, { status: 404 });

  if (status === "SUCCESS") {
    await prisma.$transaction([
      prisma.payment.update({
        where: { id: payment.id },
        data: {
          status: "PAID",
          rawResponse,
        },
      }),
      prisma.order.update({
        where: { id: payment.orderId },
        data: {
          paymentStatus: "PAID",
          orderStatus: "CONFIRMED",
        },
      }),
    ]);

    return NextResponse.json({ message: "Payment successful" });
  }

  await prisma.payment.update({
    where: { id: payment.id },
    data: {
      status: "FAILED",
      rawResponse,
    },
  });

  return NextResponse.json({ message: "Payment failed" }, { status: 400 });
}
