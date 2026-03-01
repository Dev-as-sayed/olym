import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * PUBLIC — Product details by slug
 */
export async function GET(
  req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug: slug },
    include: {
      images: true,
      category: true,
      reviews: {
        where: { approved: true },
        include: {
          user: { select: { name: true } },
        },
      },
    },
  });

  if (!product) {
    return NextResponse.json({ message: "Product not found" }, { status: 404 });
  }

  return NextResponse.json(product);
}
