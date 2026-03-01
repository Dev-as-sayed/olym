import { getAuthSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { OrderStatus } from "@/generated/prisma/enums";

export async function POST(req: Request) {
  try {
    const session = await getAuthSession();
    const { productId, rating, comment } = await req.json();

    if (rating < 1 || rating > 5) {
      return NextResponse.json({ message: "Invalid rating" }, { status: 400 });
    }

    if (!session) {
      return NextResponse.json({ message: "Unauthorised" }, { status: 400 });
    }

    // Check if user has already reviewed this product
    const existingReview = await prisma.review.findUnique({
      where: {
        userId_productId: {
          userId: session.user.id,
          productId,
        },
      },
    });

    if (existingReview) {
      return NextResponse.json(
        { message: "You have already reviewed this product" },
        { status: 400 },
      );
    }

    // Check purchase - using correct enum values from schema
    const hasPurchased = await prisma.order.findFirst({
      where: {
        userId: session.user.id,
        orderStatus: {
          in: [OrderStatus.DELIVERED], // Only DELIVERED orders can be reviewed
        },
        items: {
          some: { productId },
        },
      },
    });

    if (!hasPurchased) {
      return NextResponse.json(
        { message: "You must receive the product before reviewing" },
        { status: 403 },
      );
    }

    const review = await prisma.review.create({
      data: {
        userId: session.user.id,
        productId,
        rating,
        comment,
        approved: false, // New reviews start unapproved
      },
    });

    return NextResponse.json({
      success: true,
      review,
      message: "Review submitted successfully and pending approval",
    });
  } catch (error: any) {
    console.error("Review creation error:", error);
    return NextResponse.json(
      { message: error.message || "Review creation failed" },
      { status: 500 },
    );
  }
}

export async function GET(req: Request) {
  try {
    const session = await getAuthSession();
    const { searchParams } = new URL(req.url);
    const productId = searchParams.get("productId");
    const approved = searchParams.get("approved") === "true";

    // Build where clause
    const where: any = {};

    if (productId) {
      where.productId = productId;
    }

    // Only show approved reviews to public
    if (!session?.user || session.user.role !== "ADMIN") {
      where.approved = true;
    } else if (approved) {
      where.approved = true;
    }

    const reviews = await prisma.review.findMany({
      where,
      include: {
        user: {
          select: {
            name: true,
            image: true,
          },
        },
        product: {
          select: {
            name: true,
            slug: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    // Calculate average rating if productId is provided
    let averageRating = null;
    if (productId) {
      const result = await prisma.review.aggregate({
        where: {
          productId,
          approved: true,
        },
        _avg: {
          rating: true,
        },
        _count: true,
      });

      averageRating = {
        average: result._avg.rating,
        total: result._count,
      };
    }

    return NextResponse.json({
      reviews,
      averageRating,
    });
  } catch (error: any) {
    console.error("Reviews fetch error:", error);
    return NextResponse.json(
      { message: error.message || "Failed to fetch reviews" },
      { status: 500 },
    );
  }
}

// Add PATCH endpoint for admin to approve reviews
export async function PATCH(req: Request) {
  try {
    const session = await getAuthSession();

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json(
        { message: "Unauthorized - Admin access required" },
        { status: 401 },
      );
    }

    const { reviewId, approved } = await req.json();

    const review = await prisma.review.update({
      where: { id: reviewId },
      data: { approved },
    });

    return NextResponse.json({
      success: true,
      review,
      message: approved ? "Review approved" : "Review rejected",
    });
  } catch (error: any) {
    console.error("Review update error:", error);
    return NextResponse.json(
      { message: error.message || "Failed to update review" },
      { status: 500 },
    );
  }
}

// Add DELETE endpoint
export async function DELETE(req: Request) {
  try {
    const session = await getAuthSession();
    const { searchParams } = new URL(req.url);
    const reviewId = searchParams.get("id");

    if (!reviewId) {
      return NextResponse.json(
        { message: "Review ID required" },
        { status: 400 },
      );
    }

    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    // Check if user owns the review or is admin
    const review = await prisma.review.findUnique({
      where: { id: reviewId },
    });

    if (!review) {
      return NextResponse.json(
        { message: "Review not found" },
        { status: 404 },
      );
    }

    if (review.userId !== session.user.id && session.user.role !== "ADMIN") {
      return NextResponse.json(
        { message: "You don't have permission to delete this review" },
        { status: 403 },
      );
    }

    await prisma.review.delete({
      where: { id: reviewId },
    });

    return NextResponse.json({
      success: true,
      message: "Review deleted successfully",
    });
  } catch (error: any) {
    console.error("Review deletion error:", error);
    return NextResponse.json(
      { message: error.message || "Failed to delete review" },
      { status: 500 },
    );
  }
}
