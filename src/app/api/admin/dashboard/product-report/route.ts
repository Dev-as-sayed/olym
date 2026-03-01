import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";

export async function GET(request: Request) {
  try {
    await requireAdmin();

    const { searchParams } = new URL(request.url);
    const startDateParam = searchParams.get("startDate");
    const endDateParam = searchParams.get("endDate");
    const categoryId = searchParams.get("categoryId");

    const now = new Date();
    const defaultStartDate = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() - 30,
    );

    const startDate = startDateParam
      ? new Date(startDateParam)
      : defaultStartDate;
    const endDate = endDateParam ? new Date(endDateParam) : now;

    // Build the SQL query with conditional category filter
    let topSellingProductsQuery = `
      SELECT 
        p.id,
        p.name,
        p.price,
        p.stock,
        c.name as category_name,
        COUNT(oi.id) as units_sold,
        COALESCE(SUM(oi.quantity), 0) as total_quantity,
        COALESCE(SUM(oi.price * oi.quantity), 0) as total_revenue
      FROM "Product" p
      LEFT JOIN "OrderItem" oi ON p.id = oi."productId"
      LEFT JOIN "Order" o ON oi."orderId" = o.id
      LEFT JOIN "Category" c ON p."categoryId" = c.id
      WHERE o."createdAt" >= $1 
        AND o."createdAt" <= $2
    `;

    const queryParams: any[] = [startDate, endDate];
    let paramIndex = 3;

    // Add category filter if provided
    if (categoryId) {
      topSellingProductsQuery += ` AND p."categoryId" = $${paramIndex}`;
      queryParams.push(categoryId);
      paramIndex++;
    }

    // Complete the query
    topSellingProductsQuery += `
      GROUP BY p.id, p.name, p.price, p.stock, c.name
      ORDER BY total_quantity DESC
      LIMIT 20
    `;

    // Get top selling products using raw query with parameters
    const topSellingProducts = await prisma.$queryRawUnsafe(
      topSellingProductsQuery,
      ...queryParams,
    );

    // Get products with low stock
    const lowStockProducts = await prisma.product.findMany({
      where: {
        stock: { lt: 10 },
      },
      include: {
        category: {
          select: { name: true },
        },
      },
      orderBy: { stock: "asc" },
    });

    // Get sales by category
    const salesByCategory = await prisma.$queryRaw`
      SELECT 
        c.id,
        c.name,
        COUNT(DISTINCT p.id) as product_count,
        COUNT(oi.id) as order_item_count,
        COALESCE(SUM(oi.quantity), 0) as total_quantity,
        COALESCE(SUM(oi.price * oi.quantity), 0) as total_revenue
      FROM "Category" c
      LEFT JOIN "Product" p ON c.id = p."categoryId"
      LEFT JOIN "OrderItem" oi ON p.id = oi."productId"
      LEFT JOIN "Order" o ON oi."orderId" = o.id
        AND o."createdAt" >= ${startDate} 
        AND o."createdAt" <= ${endDate}
      GROUP BY c.id, c.name
      ORDER BY total_revenue DESC
    `;

    // Get product reviews summary
    const productReviews = await prisma.$queryRaw`
      SELECT 
        p.id,
        p.name,
        COUNT(r.id) as review_count,
        COALESCE(AVG(r.rating), 0) as avg_rating
      FROM "Product" p
      LEFT JOIN "Review" r ON p.id = r."productId"
      GROUP BY p.id, p.name
      HAVING COUNT(r.id) > 0
      ORDER BY avg_rating DESC
      LIMIT 10
    `;

    // Get total product statistics
    const totalProducts = await prisma.product.count();
    const outOfStockProducts = await prisma.product.count({
      where: { stock: 0 },
    });
    const lowStockCount = await prisma.product.count({
      where: { stock: { lt: 10, gt: 0 } },
    });

    return NextResponse.json({
      topSellingProducts,
      lowStockProducts,
      salesByCategory,
      productReviews,
      statistics: {
        totalProducts,
        outOfStockProducts,
        lowStockCount,
        inStockProducts: totalProducts - outOfStockProducts,
      },
      dateRange: {
        startDate,
        endDate,
      },
    });
  } catch (e: any) {
    console.error("Product report error:", e);
    return NextResponse.json({ message: e.message }, { status: 401 });
  }
}
