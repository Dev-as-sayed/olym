import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(
  _: Request,
  { params }: { params: Promise<{ productId: string }> },
) {
  try {
    const { productId } = await params;
    const reviews = await prisma.review.findMany({
      where: {
        productId: productId,
        approved: true,
      },
      include: {
        user: { select: { name: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    const avgRating =
      reviews.reduce((sum, r) => sum + r.rating, 0) / (reviews.length || 1);

    return NextResponse.json({
      reviews,
      avgRating: Number(avgRating.toFixed(1)),
      total: reviews.length,
    });
  } catch {
    return NextResponse.json(
      { message: "Failed to load reviews" },
      { status: 500 },
    );
  }
}
