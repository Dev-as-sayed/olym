// app/api/profile/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    // Get authenticated user session
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

    // Fetch complete user profile with all related data
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        provider: true,
        image: true,
        emailVerified: true,
        createdAt: true,
        updatedAt: true,
        addresses: {
          select: {
            id: true,
            fullName: true,
            phone: true,
            division: true,
            district: true,
            area: true,
            address: true,
            createdAt: true,
          },
          orderBy: {
            createdAt: "desc",
          },
        },
        orders: {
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
                    price: true,
                    discount: true,
                    images: {
                      select: {
                        url: true,
                      },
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
                amount: true,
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
          orderBy: {
            createdAt: "desc",
          },
          take: 10, // Last 10 orders
        },
        reviews: {
          select: {
            id: true,
            rating: true,
            comment: true,
            approved: true,
            createdAt: true,
            product: {
              select: {
                id: true,
                name: true,
                slug: true,
                images: {
                  select: {
                    url: true,
                  },
                  take: 1,
                },
              },
            },
          },
          orderBy: {
            createdAt: "desc",
          },
        },
        payments: {
          select: {
            id: true,
            provider: true,
            amount: true,
            status: true,
            transactionId: true,
            createdAt: true,
            order: {
              select: {
                id: true,
                orderStatus: true,
                totalAmount: true,
              },
            },
          },
          orderBy: {
            createdAt: "desc",
          },
        },
      },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Calculate statistics
    const statistics = {
      totalOrders: await prisma.order.count({
        where: { userId },
      }),
      totalSpent: await prisma.order
        .aggregate({
          where: {
            userId,
            paymentStatus: "PAID",
          },
          _sum: { totalAmount: true },
        })
        .then((result) => result._sum.totalAmount || 0),
      pendingOrders: await prisma.order.count({
        where: {
          userId,
          orderStatus: { in: ["PENDING", "CONFIRMED", "PROCESSING"] },
        },
      }),
      completedOrders: await prisma.order.count({
        where: {
          userId,
          orderStatus: "DELIVERED",
        },
      }),
      totalReviews: await prisma.review.count({
        where: { userId },
      }),
      averageRating: await prisma.review
        .aggregate({
          where: { userId },
          _avg: { rating: true },
        })
        .then((result) => result._avg.rating || 0),
    };

    // Format response
    const response = {
      success: true,
      data: {
        user,
        statistics,
        summary: {
          hasAddress: user.addresses.length > 0,
          hasOrders: user.orders.length > 0,
          hasReviews: user.reviews.length > 0,
          memberSince: user.createdAt,
        },
      },
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("Profile API Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const body = await request.json();

    // Validate allowed fields for update
    const allowedFields = ["name", "phone", "image"];
    const updateData: any = {};

    allowedFields.forEach((field) => {
      if (body[field] !== undefined) {
        updateData[field] = body[field];
      }
    });

    // Validate phone uniqueness if being updated
    if (updateData.phone) {
      const existingUser = await prisma.user.findFirst({
        where: {
          phone: updateData.phone,
          NOT: { id: userId },
        },
      });

      if (existingUser) {
        return NextResponse.json(
          { error: "Phone number already in use" },
          { status: 400 },
        );
      }
    }

    // Update user
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        image: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Profile updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    console.error("Profile Update Error:", error);
    return NextResponse.json(
      { error: "Failed to update profile" },
      { status: 500 },
    );
  }
}
