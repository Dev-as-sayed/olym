import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";

export async function GET() {
  try {
    await requireAdmin();

    // Get current date and dates for comparison
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const lastWeek = new Date(today);
    lastWeek.setDate(lastWeek.getDate() - 7);
    const lastMonth = new Date(today);
    lastMonth.setMonth(lastMonth.getMonth() - 1);

    // Total counts
    const totalUsers = await prisma.user.count();
    const totalOrders = await prisma.order.count();
    const totalProducts = await prisma.product.count();
    const totalRevenue = await prisma.payment.aggregate({
      where: { status: "PAID" },
      _sum: { amount: true },
    });

    // Today's data
    const todayOrders = await prisma.order.count({
      where: {
        createdAt: { gte: today },
      },
    });

    const todayRevenue = await prisma.payment.aggregate({
      where: {
        status: "PAID",
        createdAt: { gte: today },
      },
      _sum: { amount: true },
    });

    const todayUsers = await prisma.user.count({
      where: {
        createdAt: { gte: today },
      },
    });

    // Yesterday's data for comparison
    const yesterdayRevenue = await prisma.payment.aggregate({
      where: {
        status: "PAID",
        createdAt: { gte: yesterday, lt: today },
      },
      _sum: { amount: true },
    });

    const revenueChange = yesterdayRevenue._sum.amount
      ? (((todayRevenue._sum.amount || 0) -
          (yesterdayRevenue._sum.amount || 0)) /
          (yesterdayRevenue._sum.amount || 1)) *
        100
      : 0;

    // Recent orders
    const recentOrders = await prisma.order.findMany({
      take: 10,
      orderBy: { createdAt: "desc" },
      include: {
        user: { select: { name: true, email: true } },
        address: { select: { fullName: true, phone: true } },
      },
    });

    // Low stock products
    const lowStockProducts = await prisma.product.findMany({
      where: { stock: { lt: 10 } },
      take: 5,
      orderBy: { stock: "asc" },
      select: {
        id: true,
        name: true,
        stock: true,
        price: true,
      },
    });

    return NextResponse.json({
      summary: {
        totalUsers,
        totalOrders,
        totalProducts,
        totalRevenue: totalRevenue._sum.amount || 0,
        todayOrders,
        todayRevenue: todayRevenue._sum.amount || 0,
        todayUsers,
        revenueChange: Math.round(revenueChange * 100) / 100,
      },
      recentOrders,
      lowStockProducts,
    });
  } catch (e: any) {
    return NextResponse.json({ message: e.message }, { status: 401 });
  }
}
