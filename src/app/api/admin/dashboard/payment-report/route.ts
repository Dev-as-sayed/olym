import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";

export async function GET(request: Request) {
  try {
    await requireAdmin();

    const { searchParams } = new URL(request.url);
    const startDateParam = searchParams.get("startDate");
    const endDateParam = searchParams.get("endDate");
    const provider = searchParams.get("provider");
    const status = searchParams.get("status");

    const now = new Date();
    const defaultStartDate = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() - 30
    );

    const startDate = startDateParam
      ? new Date(startDateParam)
      : defaultStartDate;
    const endDate = endDateParam ? new Date(endDateParam) : now;

    // Build where clause
    const where: any = {
      createdAt: {
        gte: startDate,
        lte: endDate,
      },
    };

    if (provider && provider !== "ALL") {
      where.provider = provider;
    }

    if (status && status !== "ALL") {
      where.status = status;
    }

    // Get payments with details
    const payments = await prisma.payment.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
          },
        },
        order: {
          select: {
            id: true,
            totalAmount: true,
            orderStatus: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    // Get payment statistics
    const totalPayments = await prisma.payment.count({ where });
    const successfulPayments = await prisma.payment.count({
      where: { ...where, status: "PAID" },
    });
    const pendingPayments = await prisma.payment.count({
      where: { ...where, status: "PENDING" },
    });
    const failedPayments = await prisma.payment.count({
      where: { ...where, status: "FAILED" },
    });

    // Get revenue by payment method
    const revenueByProvider = await prisma.payment.groupBy({
      by: ["provider"],
      where: {
        ...where,
        status: "PAID",
      },
      _sum: { amount: true },
      _count: { id: true },
    });

    // Get daily revenue trend
    const dailyRevenue = await prisma.$queryRaw`
      SELECT 
        DATE("createdAt") as date,
        provider,
        status,
        COUNT(*) as count,
        COALESCE(SUM(amount), 0) as total_amount
      FROM "Payment"
      WHERE "createdAt" >= ${startDate} 
        AND "createdAt" <= ${endDate}
        AND status = 'PAID'
      GROUP BY DATE("createdAt"), provider, status
      ORDER BY date DESC
    `;

    return NextResponse.json({
      payments,
      statistics: {
        totalPayments,
        successfulPayments,
        pendingPayments,
        failedPayments,
        successRate:
          totalPayments > 0 ? (successfulPayments / totalPayments) * 100 : 0,
      },
      revenueByProvider,
      dailyRevenue,
      dateRange: {
        startDate,
        endDate,
      },
    });
  } catch (e: any) {
    return NextResponse.json({ message: e.message }, { status: 401 });
  }
}
