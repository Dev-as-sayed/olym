// app/api/profile/orders/route.ts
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
    const searchParams = request.nextUrl.searchParams;

    // Pagination
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const skip = (page - 1) * limit;

    // Filters
    const status = searchParams.get("status");
    const sortBy = searchParams.get("sortBy") || "createdAt";
    const sortOrder = searchParams.get("sortOrder") || "desc";

    const whereClause: any = { userId };
    if (status) {
      whereClause.orderStatus = status;
    }

    // Get orders with pagination
    const [orders, totalOrders] = await Promise.all([
      prisma.order.findMany({
        where: whereClause,
        select: {
          id: true,
          totalAmount: true,
          deliveryFee: true,
          paymentMethod: true,
          paymentStatus: true,
          orderStatus: true,
          createdAt: true,
          updatedAt: true,
          address: {
            select: {
              fullName: true,
              phone: true,
              area: true,
              address: true,
            },
          },
          items: {
            select: {
              id: true,
              quantity: true,
              price: true,
              product: {
                select: {
                  id: true,
                  name: true,
                  slug: true,
                  images: {
                    select: { url: true },
                    take: 1,
                  },
                },
              },
            },
          },
          payment: {
            select: {
              id: true,
              provider: true,
              status: true,
              transactionId: true,
              createdAt: true,
            },
          },
          delivery: {
            select: {
              id: true,
              partner: true,
              trackingCode: true,
              status: true,
              createdAt: true,
            },
          },
        },
        orderBy: { [sortBy]: sortOrder },
        skip,
        take: limit,
      }),
      prisma.order.count({
        where: whereClause,
      }),
    ]);

    return NextResponse.json({
      success: true,
      data: {
        orders,
        pagination: {
          page,
          limit,
          total: totalOrders,
          totalPages: Math.ceil(totalOrders / limit),
          hasNextPage: skip + limit < totalOrders,
          hasPrevPage: page > 1,
        },
      },
    });
  } catch (error) {
    console.error("Profile Orders Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
