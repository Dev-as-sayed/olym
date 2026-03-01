// app/api/profile/addresses/route.ts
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

    const addresses = await prisma.address.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      success: true,
      data: addresses,
    });
  } catch (error) {
    console.error("Profile Addresses Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const body = await request.json();

    // Validate required fields
    const requiredFields = [
      "fullName",
      "phone",
      "division",
      "district",
      "area",
      "address",
    ];
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { error: `${field} is required` },
          { status: 400 },
        );
      }
    }

    // Create new address
    const address = await prisma.address.create({
      data: {
        userId,
        fullName: body.fullName,
        phone: body.phone,
        division: body.division,
        district: body.district,
        area: body.area,
        address: body.address,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Address added successfully",
        data: address,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Add Address Error:", error);
    return NextResponse.json(
      { error: "Failed to add address" },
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

    if (!body.id) {
      return NextResponse.json(
        { error: "Address ID is required" },
        { status: 400 },
      );
    }

    // Verify address belongs to user
    const existingAddress = await prisma.address.findFirst({
      where: {
        id: body.id,
        userId,
      },
    });

    if (!existingAddress) {
      return NextResponse.json(
        { error: "Address not found or unauthorized" },
        { status: 404 },
      );
    }

    // Update address
    const updatedAddress = await prisma.address.update({
      where: { id: body.id },
      data: {
        fullName: body.fullName,
        phone: body.phone,
        division: body.division,
        district: body.district,
        area: body.area,
        address: body.address,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Address updated successfully",
      data: updatedAddress,
    });
  } catch (error) {
    console.error("Update Address Error:", error);
    return NextResponse.json(
      { error: "Failed to update address" },
      { status: 500 },
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const searchParams = request.nextUrl.searchParams;
    const addressId = searchParams.get("id");

    if (!addressId) {
      return NextResponse.json(
        { error: "Address ID is required" },
        { status: 400 },
      );
    }

    // Verify address belongs to user
    const existingAddress = await prisma.address.findFirst({
      where: {
        id: addressId,
        userId,
      },
    });

    if (!existingAddress) {
      return NextResponse.json(
        { error: "Address not found or unauthorized" },
        { status: 404 },
      );
    }

    // Check if address is used in any orders
    const ordersWithAddress = await prisma.order.count({
      where: { addressId },
    });

    if (ordersWithAddress > 0) {
      return NextResponse.json(
        { error: "Cannot delete address used in orders" },
        { status: 400 },
      );
    }

    // Delete address
    await prisma.address.delete({
      where: { id: addressId },
    });

    return NextResponse.json({
      success: true,
      message: "Address deleted successfully",
    });
  } catch (error) {
    console.error("Delete Address Error:", error);
    return NextResponse.json(
      { error: "Failed to delete address" },
      { status: 500 },
    );
  }
}
