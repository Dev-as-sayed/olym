import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";

export async function GET(request: Request) {
  try {
    await requireAdmin();

    const { searchParams } = new URL(request.url);
    const startDateParam = searchParams.get("startDate");
    const endDateParam = searchParams.get("endDate");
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

    if (status && status !== "ALL") {
      where.orderStatus = status;
    }

    // Get orders with details
    const orders = await prisma.order.findMany({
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
        address: {
          select: {
            fullName: true,
            phone: true,
            district: true,
          },
        },
        items: {
          include: {
            product: {
              select: {
                name: true,
                price: true,
              },
            },
          },
        },
        payment: {
          select: {
            status: true,
            provider: true,
            transactionId: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    // Get order statistics
    const totalOrders = await prisma.order.count({ where });
    const pendingOrders = await prisma.order.count({
      where: { ...where, orderStatus: "PENDING" },
    });
    const completedOrders = await prisma.order.count({
      where: { ...where, orderStatus: "DELIVERED" },
    });
    const cancelledOrders = await prisma.order.count({
      where: { ...where, orderStatus: "CANCELLED" },
    });

    // Get revenue
    const revenueData = await prisma.payment.aggregate({
      where: {
        status: "PAID",
        createdAt: {
          gte: startDate,
          lte: endDate,
        },
      },
      _sum: { amount: true },
      _avg: { amount: true },
    });

    // Get average order value
    const avgOrderValue = revenueData._avg.amount || 0;

    return NextResponse.json({
      orders,
      statistics: {
        totalOrders,
        pendingOrders,
        completedOrders,
        cancelledOrders,
        totalRevenue: revenueData._sum.amount || 0,
        avgOrderValue,
      },
      dateRange: {
        startDate,
        endDate,
      },
    });
  } catch (e: any) {
    return NextResponse.json({ message: e.message }, { status: 401 });
  }
}
