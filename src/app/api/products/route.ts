import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const page = Number(searchParams.get("page") ?? 1);
  const limit = Number(searchParams.get("limit") ?? 10);
  const category = searchParams.get("category");
  const q = searchParams.get("q");
  const sort = searchParams.get("sort") ?? "newest";

  const minPriceParam = searchParams.get("minPrice");
  const maxPriceParam = searchParams.get("maxPrice");

  const minPrice = minPriceParam ? Number(minPriceParam) : undefined;
  const maxPrice = maxPriceParam ? Number(maxPriceParam) : undefined;

  const inStock = searchParams.get("inStock");
  const featured = searchParams.get("featured") === "true";
  const excludeOutOfStock = searchParams.get("excludeOutOfStock") === "true";

  console.log("Hit get product api end point");

  const where: any = {};

  /////////////////////////////////
  // Stock filters
  /////////////////////////////////

  if (inStock === "true") {
    where.stock = { gt: 0 };
  }

  if (excludeOutOfStock) {
    where.stock = { gt: 0 };
  }

  /////////////////////////////////
  // Category filter
  /////////////////////////////////

  if (category) {
    where.category = {
      is: { slug: category },
    };
  }

  /////////////////////////////////
  // Search query
  /////////////////////////////////

  if (q) {
    where.OR = [
      { name: { contains: q, mode: "insensitive" } },
      { description: { contains: q, mode: "insensitive" } },
      {
        category: {
          is: {
            name: { contains: q, mode: "insensitive" },
          },
        },
      },
    ];
  }

  /////////////////////////////////
  // Price filter
  /////////////////////////////////

  if (minPrice !== undefined || maxPrice !== undefined) {
    where.price = {};

    if (minPrice !== undefined) where.price.gte = minPrice;
    if (maxPrice !== undefined) where.price.lte = maxPrice;
  }

  /////////////////////////////////
  // Featured
  /////////////////////////////////

  if (featured) {
    where.featured = true;
  }

  /////////////////////////////////
  // Sorting
  /////////////////////////////////

  let orderBy: any = { createdAt: "desc" };

  switch (sort) {
    case "price-low":
      orderBy = { price: "asc" };
      break;

    case "price-high":
      orderBy = { price: "desc" };
      break;

    case "discount":
      orderBy = { discount: "desc" };
      break;

    case "newest":
      orderBy = { createdAt: "desc" };
      break;

    case "popular":
      orderBy = { createdAt: "desc" };
      break;

    case "bestsellers":
      orderBy = { createdAt: "desc" };
      break;
  }

  /////////////////////////////////
  // Fetch products
  /////////////////////////////////

  const products = await prisma.product.findMany({
    where,
    include: {
      images: true,
      category: true,
      reviews: {
        where: { approved: true },
        select: { rating: true },
      },
    },
    skip: (page - 1) * limit,
    take: limit,
    orderBy,
  });

  console.log(products);

  /////////////////////////////////
  // Calculate metrics
  /////////////////////////////////

  const productsWithMetrics = products.map((product) => {
    const reviews = product.reviews || [];
    const orderItems: any[] = [];

    const totalReviews = reviews.length;

    const averageRating =
      totalReviews > 0
        ? reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews
        : 0;

    const totalSold = orderItems.reduce((sum, item) => sum + item.quantity, 0);

    const popularityScore =
      totalReviews * 2 + totalSold * 1 + averageRating * 10;

    const isNew = isProductNew(product.createdAt);

    const stockStatus = getStockStatus(product.stock);

    return {
      ...product,
      totalReviews,
      averageRating: Number(averageRating.toFixed(1)),
      totalSold,
      popularityScore,
      isNew,
      stockStatus,
      discountedPrice: calculateDiscountedPrice(
        product.price,
        product.discount,
      ),
    };
  });

  /////////////////////////////////
  // Additional sorting
  /////////////////////////////////

  const sortedProducts = [...productsWithMetrics];

  if (sort === "popular") {
    sortedProducts.sort((a, b) => b.popularityScore - a.popularityScore);
  } else if (sort === "bestsellers") {
    sortedProducts.sort((a, b) => b.totalSold - a.totalSold);
  }

  /////////////////////////////////
  // Pagination count
  /////////////////////////////////

  const totalCount = await prisma.product.count({ where });

  /////////////////////////////////
  // Response
  /////////////////////////////////

  return NextResponse.json({
    products: sortedProducts,
    pagination: {
      page,
      limit,
      total: totalCount,
      totalPages: Math.ceil(totalCount / limit),
      hasNext: page * limit < totalCount,
      hasPrevious: page > 1,
    },
    filters: {
      sort,
      category,
      search: q,
      minPrice,
      maxPrice,
    },
  });
}

// Helper functions
function isProductNew(createdAt: Date): boolean {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  return new Date(createdAt) > thirtyDaysAgo;
}

function getStockStatus(stock: number): string {
  if (stock === 0) return "out_of_stock";
  if (stock <= 10) return "low_stock";
  return "in_stock";
}

function calculateDiscountedPrice(price: number, discount: number): number {
  return price * (1 - discount / 100);
}

/**
 * ADMIN — Create product
 */
export async function POST(req: Request) {
  try {
    await requireAdmin();
    const body = await req.json();

    const {
      name,
      slug,
      description,
      price,
      discount,
      stock,
      categoryId,
      images,
    } = body;

    if (!name || !slug || !price || !stock || !categoryId) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 },
      );
    }

    const product = await prisma.product.create({
      data: {
        name,
        slug,
        description,
        price,
        discount,
        stock,
        categoryId,
        images: {
          create: images?.map((url: string) => ({ url })) ?? [],
        },
      },
      include: { images: true },
    });

    return NextResponse.json(product, { status: 201 });
  } catch {
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
  }
}
