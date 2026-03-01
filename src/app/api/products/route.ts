import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";

/**
 * PUBLIC — Product list
 * Supports pagination, category filter, search
 */
// export async function GET(req: Request) {
//   const { searchParams } = new URL(req.url);

//   const page = Number(searchParams.get("page") ?? 1);
//   const limit = Number(searchParams.get("limit") ?? 10);
//   const category = searchParams.get("category");
//   const q = searchParams.get("q");

//   const where: any = {
//     stock: { gt: 0 },
//   };

//   if (category) where.category = { slug: category };
//   if (q) where.name = { contains: q, mode: "insensitive" };

//   const products = await prisma.product.findMany({
//     where,
//     include: {
//       images: true,
//       category: true,
//       reviews: {
//         where: { approved: true },
//         select: { rating: true },
//       },
//     },
//     skip: (page - 1) * limit,
//     take: limit,
//     orderBy: { createdAt: "desc" },
//   });

//   console.log(products);

//   return NextResponse.json(products);
// }

/**
 * PUBLIC — Product list
 * Supports pagination, category filter, search, and special queries
 *
 * Query Parameters:
 * - page: Page number (default: 1)
 * - limit: Items per page (default: 10)
 * - category: Filter by category slug
 * - q: Search query
 * - sort: Sort by 'newest', 'popular', 'bestsellers', 'price-low', 'price-high'
 * - minPrice: Minimum price filter
 * - maxPrice: Maximum price filter
 * - inStock: Filter only in-stock products (default: true)
 * - featured: Get featured products only
 */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const page = Number(searchParams.get("page") ?? 1);
  const limit = Number(searchParams.get("limit") ?? 10);
  const category = searchParams.get("category");
  const q = searchParams.get("q");
  const sort = searchParams.get("sort") ?? "newest";
  const minPrice = Number(searchParams.get("minPrice"));
  const maxPrice = Number(searchParams.get("maxPrice"));
  const inStock = searchParams.get("inStock") !== "false";
  const featured = searchParams.get("featured") === "true";
  const excludeOutOfStock = searchParams.get("excludeOutOfStock") === "true";

  // Build where clause
  const where: any = {};

  // Stock filter
  if (inStock) {
    where.stock = { gt: 0 };
  }

  if (excludeOutOfStock) {
    where.stock = { gt: 0 };
  }

  // Category filter
  if (category) {
    where.category = { slug: category };
  }

  // Search query
  if (q) {
    where.OR = [
      { name: { contains: q, mode: "insensitive" } },
      { description: { contains: q, mode: "insensitive" } },
      { category: { name: { contains: q, mode: "insensitive" } } },
    ];
  }

  // Price range filter
  if (!isNaN(minPrice) || !isNaN(maxPrice)) {
    where.price = {};
    if (!isNaN(minPrice)) where.price.gte = minPrice;
    if (!isNaN(maxPrice)) where.price.lte = maxPrice;
  }

  // Featured products (you can add a featured field to your Product model)
  if (featured) {
    where.featured = true; // Add this field to your Product model
  }

  // Build orderBy based on sort parameter
  let orderBy: any = { createdAt: "desc" };

  switch (sort) {
    case "price-low":
      orderBy = { price: "asc" };
      break;
    case "price-high":
      orderBy = { price: "desc" };
      break;
    case "newest":
      orderBy = { createdAt: "desc" };
      break;
    case "popular":
      // We'll sort by review count/rating after fetching
      orderBy = { createdAt: "desc" };
      break;
    case "bestsellers":
      // We'll sort by sales count after fetching
      orderBy = { createdAt: "desc" };
      break;
    case "discount":
      orderBy = { discount: "desc" };
      break;
  }

  // Fetch products with related data
  const products = await prisma.product.findMany({
    where,
    include: {
      images: true,
      category: true,
      reviews: {
        where: { approved: true },
        select: { rating: true },
      },
      orderItems: {
        select: { quantity: true },
      },
    },
    skip: (page - 1) * limit,
    take: limit,
    orderBy,
  });

  // Calculate additional metrics for each product
  const productsWithMetrics = products.map((product) => {
    const reviews = product.reviews || [];
    const orderItems = product.orderItems || [];

    const totalReviews = reviews.length;
    const averageRating =
      totalReviews > 0
        ? reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews
        : 0;

    const totalSold = orderItems.reduce((sum, item) => sum + item.quantity, 0);

    // Calculate popularity score (combines reviews and sales)
    const popularityScore =
      totalReviews * 2 + totalSold * 1 + averageRating * 10;

    // Check if product is new (within last 30 days)
    const isNew = isProductNew(product.createdAt);

    // Check stock status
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

  // Apply additional sorting for popular and bestsellers
  const sortedProducts = [...productsWithMetrics];

  if (sort === "popular") {
    sortedProducts.sort((a, b) => b.popularityScore - a.popularityScore);
  } else if (sort === "bestsellers") {
    sortedProducts.sort((a, b) => b.totalSold - a.totalSold);
  }

  // Get total count for pagination
  const totalCount = await prisma.product.count({ where });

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
      minPrice: !isNaN(minPrice) ? minPrice : undefined,
      maxPrice: !isNaN(maxPrice) ? maxPrice : undefined,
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
