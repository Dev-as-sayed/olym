import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";

interface Params {
  params: Promise<{ id: string }>;
}

/**
 * ADMIN — Update product
 */
export async function PUT(req: Request, { params }: Params) {
  try {
    await requireAdmin();
    const body = await req.json();
    const { id } = await params;

    const product = await prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 },
      );
    }

    const updated = await prisma.product.update({
      where: { id },
      data: body,
    });

    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
  }
}

/**
 * ADMIN — Delete product
 */
export async function DELETE(req: Request, { params }: Params) {
  try {
    await requireAdmin();

    const { id } = await params;
    await prisma.product.delete({
      where: { id },
    });

    return NextResponse.json(
      { message: "Product deleted successfully" },
      { status: 200 },
    );
  } catch {
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
  }
}
