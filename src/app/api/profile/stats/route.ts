// app/api/profile/stats/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

    // Parallel queries for better performance
    const [
      totalOrders,
      spentData,
      pendingOrders,
      completedOrders,
      totalReviews,
      averageRating,
      recentOrder,
      addressCount,
    ] = await Promise.all([
      // Total orders
      prisma.order.count({
        where: { userId },
      }),
      // Total spent
      prisma.order.aggregate({
        where: {
          userId,
          paymentStatus: "PAID",
        },
        _sum: { totalAmount: true },
      }),
      // Pending orders
      prisma.order.count({
        where: {
          userId,
          orderStatus: { in: ["PENDING", "CONFIRMED", "PROCESSING"] },
        },
      }),
      // Completed orders
      prisma.order.count({
        where: {
          userId,
          orderStatus: "DELIVERED",
        },
      }),
      // Total reviews
      prisma.review.count({
        where: { userId },
      }),
      // Average rating
      prisma.review.aggregate({
        where: { userId },
        _avg: { rating: true },
      }),
      // Most recent order
      prisma.order.findFirst({
        where: { userId },
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          orderStatus: true,
          totalAmount: true,
          createdAt: true,
        },
      }),
      // Address count
      prisma.address.count({
        where: { userId },
      }),
    ]);

    const statistics = {
      totalOrders,
      totalSpent: spentData._sum.totalAmount || 0,
      pendingOrders,
      completedOrders,
      totalReviews,
      averageRating: averageRating._avg.rating || 0,
      recentOrder,
      addressCount,
      orderChart: await getOrderChartData(userId),
      spendingByMonth: await getSpendingByMonth(userId),
    };

    return NextResponse.json({
      success: true,
      data: statistics,
    });
  } catch (error) {
    console.error("Profile Stats Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

async function getOrderChartData(userId: string) {
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  const orders = await prisma.order.groupBy({
    by: ["createdAt"],
    where: {
      userId,
      createdAt: {
        gte: sixMonthsAgo,
      },
    },
    _count: {
      _all: true,
    },
  });

  // Process for chart data
  return orders.map((order) => ({
    date: order.createdAt,
    count: order._count._all,
  }));
}

async function getSpendingByMonth(userId: string) {
  const oneYearAgo = new Date();
  oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

  const orders = await prisma.order.groupBy({
    by: ["createdAt"],
    where: {
      userId,
      paymentStatus: "PAID",
      createdAt: {
        gte: oneYearAgo,
      },
    },
    _sum: {
      totalAmount: true,
    },
  });

  // Group by month
  const monthlySpending: Record<string, number> = {};

  orders.forEach((order) => {
    const month = order.createdAt.toISOString().slice(0, 7); // YYYY-MM
    monthlySpending[month] =
      (monthlySpending[month] || 0) + (order._sum.totalAmount || 0);
  });

  return Object.entries(monthlySpending).map(([month, amount]) => ({
    month,
    amount,
  }));
}
