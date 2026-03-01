// app/api/products/new-arrivals/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * GET /api/products/new-arrivals
 * Get products added in the last 30 days
 */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const limit = Number(searchParams.get("limit") ?? 8);

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const products = await prisma.product.findMany({
    where: {
      createdAt: { gte: thirtyDaysAgo },
      stock: { gt: 0 },
    },
    include: {
      images: true,
      category: true,
      reviews: {
        where: { approved: true },
        select: { rating: true },
      },
    },
    orderBy: { createdAt: "desc" },
    take: limit,
  });

  // Add metrics
  const productsWithMetrics = products.map((product) => {
    const reviews = product.reviews || [];
    const totalReviews = reviews.length;
    const averageRating =
      totalReviews > 0
        ? reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews
        : 0;

    return {
      ...product,
      totalReviews,
      averageRating: Number(averageRating.toFixed(1)),
      isNew: true,
      discountedPrice: calculateDiscountedPrice(
        product.price,
        product.discount,
      ),
    };
  });

  return NextResponse.json(productsWithMetrics);
}

function calculateDiscountedPrice(price: number, discount: number): number {
  return price * (1 - discount / 100);
}
