import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";

export async function GET(request: Request) {
  try {
    await requireAdmin();

    const { searchParams } = new URL(request.url);
    const period = searchParams.get("period") || "week"; // week, month, year

    const now = new Date();
    const startDate = new Date();

    if (period === "week") {
      startDate.setDate(now.getDate() - 7);
    } else if (period === "month") {
      startDate.setMonth(now.getMonth() - 1);
    } else if (period === "year") {
      startDate.setFullYear(now.getFullYear() - 1);
    } else {
      startDate.setDate(now.getDate() - 7); // default to week
    }

    // Get sales data grouped by day
    const salesData = await prisma.$queryRaw`
      SELECT 
        DATE(p."createdAt") as date,
        COUNT(DISTINCT o.id) as order_count,
        COUNT(p.id) as payment_count,
        COALESCE(SUM(p.amount), 0) as total_amount
      FROM "Payment" p
      LEFT JOIN "Order" o ON p."orderId" = o.id
      WHERE p."createdAt" >= ${startDate}
        AND p.status = 'PAID'
      GROUP BY DATE(p."createdAt")
      ORDER BY date
    `;

    // Get sales by payment method
    const paymentMethodData = await prisma.payment.groupBy({
      by: ["provider"],
      where: {
        createdAt: { gte: startDate },
        status: "PAID",
      },
      _sum: { amount: true },
      _count: { id: true },
    });

    // Get sales by order status
    const orderStatusData = await prisma.order.groupBy({
      by: ["orderStatus"],
      where: {
        createdAt: { gte: startDate },
      },
      _count: { id: true },
    });

    return NextResponse.json({
      salesData,
      paymentMethodData,
      orderStatusData,
      period,
    });
  } catch (e: any) {
    return NextResponse.json({ message: e.message }, { status: 401 });
  }
}
