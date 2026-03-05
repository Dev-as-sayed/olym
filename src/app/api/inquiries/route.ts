import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cn } from "@/types/utils";

/**
 * GET — Fetch All Inquiries
 */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const status = searchParams.get("status");
  const priority = searchParams.get("priority");

  const inquiries = await prisma.inquiry.findMany({
    where: {
      status: status ? (status as any) : undefined,
      priority: priority ? (priority as any) : undefined,
    },
    include: {
      user: true,
      address: true,

      items: {
        include: {
          product: {
            include: {
              images: true,
            },
          },
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return NextResponse.json(inquiries);
}

/**
 * POST — Create Inquiry with Multiple Products
 */
export async function POST(req: Request) {
  try {
    const body = await req.json();

    console.log("Received Inquiry Payload:", body);

    /*
      Expected payload

      {
        userId: "",
        customerName: "",
        customerPhone: "",
        customerEmail: "",
        message: "",

        items: [
          { productId: "", quantity: 2 },
          { productId: "", quantity: 1 }
        ]
      }
    */

    const inquiry = await prisma.inquiry.create({
      data: {
        userId: body.userId,
        addressId: body.addressId,

        customerName: body.customerName,
        customerEmail: body.customerEmail,
        customerPhone: body.customerPhone,

        message: body.message,
        preferredContact: body.preferredContact,
        preferredTime: body.preferredTime,

        items: {
          create: body.items.map((item: any) => ({
            productId: item.productId,
            quantity: item.quantity || 1,
            message: item.message || null,
          })),
        },
      },

      include: {
        user: true,
        address: true,
        items: {
          include: {
            product: {
              include: {
                images: true,
              },
            },
          },
        },
      },
    });

    return NextResponse.json(inquiry, { status: 201 });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to create inquiry" },
      { status: 500 },
    );
  }
}
